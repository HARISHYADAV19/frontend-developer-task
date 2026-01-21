import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';
import Sidebar from '../components/Sidebar';
import { taskAPI } from '../services/api';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await taskAPI.getTasks();
      const taskData = response.data.tasks;
      setTasks(taskData);
      
      setStats({
        total: taskData.length,
        pending: taskData.filter(t => t.status === 'pending').length,
        inProgress: taskData.filter(t => t.status === 'in-progress').length,
        completed: taskData.filter(t => t.status === 'completed').length
      });
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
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
            <h4 className="mb-0">Dashboard</h4>
            <p className="text-muted mb-0">Welcome back, {user?.name}!</p>
          </div>
          <div className="user-info">
            <img src={user?.avatar} alt="User" className="user-avatar" />
            <div>
              <strong>{user?.name}</strong>
              <p className="text-muted mb-0 small">{user?.email}</p>
            </div>
          </div>
        </div>

        <Container fluid>
          <Row className="mb-4">
            <Col md={3}>
              <div className="stats-card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                <div className="stats-icon">
                  <i className="bi bi-list-check"></i>
                </div>
                <div className="stats-value">{stats.total}</div>
                <div>Total Tasks</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="stats-card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
                <div className="stats-icon">
                  <i className="bi bi-clock"></i>
                </div>
                <div className="stats-value">{stats.pending}</div>
                <div>Pending Tasks</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="stats-card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
                <div className="stats-icon">
                  <i className="bi bi-hourglass-split"></i>
                </div>
                <div className="stats-value">{stats.inProgress}</div>
                <div>In Progress</div>
              </div>
            </Col>
            <Col md={3}>
              <div className="stats-card" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
                <div className="stats-icon">
                  <i className="bi bi-check-circle"></i>
                </div>
                <div className="stats-value">{stats.completed}</div>
                <div>Completed</div>
              </div>
            </Col>
          </Row>

          <Row>
            <Col md={12}>
              <Card>
                <Card.Body>
                  <h5 className="mb-4">
                    <i className="bi bi-lightning-charge-fill text-primary me-2"></i>
                    Recent Tasks
                  </h5>
                  {tasks.length === 0 ? (
                    <div className="text-center py-5">
                      <i className="bi bi-inbox" style={{ fontSize: '48px', color: '#ccc' }}></i>
                      <p className="text-muted mt-3">No tasks yet. Create your first task!</p>
                    </div>
                  ) : (
                    <div>
                      {tasks.slice(0, 5).map((task) => (
                        <div
                          key={task._id}
                          className={`task-card card mb-3 ${task.status}`}
                        >
                          <Card.Body>
                            <div className="d-flex justify-content-between align-items-start">
                              <div>
                                <h6 className="mb-2">{task.title}</h6>
                                <p className="text-muted mb-2">{task.description}</p>
                                <div className="d-flex gap-2">
                                  <span className={`badge bg-${
                                    task.status === 'completed' ? 'success' :
                                    task.status === 'in-progress' ? 'warning' : 'secondary'
                                  }`}>
                                    {task.status}
                                  </span>
                                  <span className={`badge-priority ${task.priority}`}>
                                    {task.priority} priority
                                  </span>
                                </div>
                              </div>
                              <small className="text-muted">
                                {new Date(task.createdAt).toLocaleDateString()}
                              </small>
                            </div>
                          </Card.Body>
                        </div>
                      ))}
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Dashboard;