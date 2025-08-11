import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, ListGroup } from 'react-bootstrap';
import axios from 'axios';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get('/api/services');
        setServices(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching services:', error);
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading services...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="text-center mb-5">Our Services</h1>
      <Row>
        {services.map((service) => (
          <Col key={service.id} lg={4} md={6} className="mb-4">
            <Card className="h-100 shadow">
              <Card.Header className="bg-primary text-white">
                <h4 className="mb-0">{service.category}</h4>
              </Card.Header>
              <Card.Body>
                <ListGroup variant="flush">
                  {service.services.map((item, index) => (
                    <ListGroup.Item key={index} className="border-0">
                      <i className="fas fa-check text-success me-2"></i>
                      {item}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
              <Card.Footer className="text-center">
                <small className="text-muted">
                  Contact us for pricing and more details
                </small>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Additional Information */}
      <Row className="mt-5">
        <Col md={6}>
          <Card className="bg-light">
            <Card.Body>
              <h5>Service Process</h5>
              <ol>
                <li>Contact us with your requirements</li>
                <li>Get a quote and timeline</li>
                <li>Submit required documents</li>
                <li>We process your request</li>
                <li>Receive your completed service</li>
              </ol>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6}>
          <Card className="bg-light">
            <Card.Body>
              <h5>Why Choose Our Services?</h5>
              <ul>
                <li>Fast and reliable service</li>
                <li>Competitive pricing</li>
                <li>Experienced team</li>
                <li>Quality guaranteed</li>
                <li>Customer satisfaction</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Services; 