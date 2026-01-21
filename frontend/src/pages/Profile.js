import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import Sidebar from '../components/Sidebar';
import { userAPI } from '../services/api';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    bio: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await userAPI.getProfile();
      const userData = response.data.user;
      setUser(userData);
      setFormData({
        name: userData.name,
        bio: userData.bio || ''
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setUpdating(true);

    try {
      const response = await userAPI.updateProfile(formData);
      const updatedUser = response.data.user;
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setMessage('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <div className="top-bar">
          <div>
            <h4 className="mb-0">Profile Settings</h4>
            <p className="text-muted mb-0">Manage your account information</p>
          </div>
        </div>

        <Container fluid>
          <Row>
            <Col md={4}>
              <Card className="text-center">
                <Card.Body>
                  <img
                    src={user?.avatar}
                    alt="User Avatar"
                    className="rounded-circle mb-3"
                    style={{ width: '150px', height: '150px', border: '5px solid #667eea' }}
                  />
                  <h5>{user?.name}</h5>
                  <p className="text-muted">{user?.email}</p>
                  <p className="text-muted small">
                    <i className="bi bi-calendar me-2"></i>
                    Member since {new Date(user?.createdAt).toLocaleDateString()}
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={8}>
              <Card>
                <Card.Body>
                  <h5 className="mb-4">
                    <i className="bi bi-person-circle text-primary me-2"></i>
                    Edit Profile
                  </h5>
                  
                  {message && <Alert variant="success">{message}</Alert>}
                  {error && <Alert variant="danger">{error}</Alert>}

                  <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        value={user?.email}
                        disabled
                        readOnly
                      />
                      <Form.Text className="text-muted">
                        Email cannot be changed
                      </Form.Text>
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>Bio</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        placeholder="Tell us about yourself..."
                        value={formData.bio}
                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                        maxLength={200}
                      />
                      <Form.Text className="text-muted">
                        {formData.bio.length}/200 characters
                      </Form.Text>
                    </Form.Group>

                    <Button
                      type="submit"
                      className="btn-gradient"
                      disabled={updating}
                    >
                      {updating ? (
                        <>
                          <Spinner
                            as="span"
                            animation="border"
                            size="sm"
                            role="status"
                            aria-hidden="true"
                            className="me-2"
                          />
                          Updating...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-save me-2"></i>
                          Save Changes
                        </>
                      )}
                    </Button>
                  </Form>
                </Card.Body>
              </Card>

              <Card className="mt-4">
                <Card.Body>
                  <h5 className="mb-3">
                    <i className="bi bi-shield-lock text-warning me-2"></i>
                    Account Security
                  </h5>
                  <p className="text-muted">
                    Your password is securely encrypted. Contact support if you need to reset your password.
                  </p>
                  <Button variant="outline-primary">
                    <i className="bi bi-key me-2"></i>
                    Change Password
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Profile;