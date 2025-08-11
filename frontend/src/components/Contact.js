import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ show: false, message: '', variant: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ show: false, message: '', variant: '' });

    try {
      const response = await axios.post('/api/contact', formData);
      setAlert({
        show: true,
        message: response.data.message,
        variant: 'success'
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      setAlert({
        show: true,
        message: 'Error submitting form. Please try again.',
        variant: 'danger'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">Contact Us</h1>
      
      {alert.show && (
        <Alert variant={alert.variant} dismissible onClose={() => setAlert({ show: false, message: '', variant: '' })}>
          {alert.message}
        </Alert>
      )}

      <Row>
        <Col lg={8} md={7}>
          <Card className="shadow">
            <Card.Header className="bg-primary text-white">
              <h4 className="mb-0">Send us a Message</h4>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Form.Group className="mb-3">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Message *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Button type="submit" variant="primary" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4} md={5}>
          <Card className="shadow mb-4">
            <Card.Header className="bg-success text-white">
              <h5 className="mb-0">Contact Information</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <h6><i className="fas fa-map-marker-alt text-primary me-2"></i>Address</h6>
                <p className="mb-0">
                  Negi Ji Enterprises<br />
                  Main Market, Near Bus Stand<br />
                  [Your City], [Your State] - [PIN Code]
                </p>
              </div>
              <div className="mb-3">
                <h6><i className="fas fa-phone text-primary me-2"></i>Phone</h6>
                <p className="mb-0">
                  <a href="tel:+918979154730" className="text-decoration-none">
                    +91 8979154730 , +91 8057343630
                  </a>
                </p>
              </div>
              <div className="mb-3">
                <h6><i className="fas fa-envelope text-primary me-2"></i>Email</h6>
                <p className="mb-0">
                  <a href="mailto:info@negiji.com" className="text-decoration-none">
                    info@negiji.com
                  </a>
                </p>
              </div>
              <div className="mb-3">
                <h6><i className="fas fa-clock text-primary me-2"></i>Business Hours</h6>
                <p className="mb-0">
                  Monday - Saturday: 9:00 AM - 7:00 PM<br />
                  Sunday: 10:00 AM - 5:00 PM
                </p>
              </div>
            </Card.Body>
          </Card>

          <Card className="shadow">
            <Card.Header className="bg-info text-white">
              <h5 className="mb-0">Quick Services</h5>
            </Card.Header>
            <Card.Body>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <i className="fas fa-check text-success me-2"></i>
                  CSC Services
                </li>
                <li className="mb-2">
                  <i className="fas fa-check text-success me-2"></i>
                  Printing Solutions
                </li>
                <li className="mb-2">
                  <i className="fas fa-check text-success me-2"></i>
                  Online Solutions
                </li>
                <li className="mb-2">
                  <i className="fas fa-check text-success me-2"></i>
                  Digital Marketing
                </li>
                <li className="mb-2">
                  <i className="fas fa-check text-success me-2"></i>
                  Website Development
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Contact; 