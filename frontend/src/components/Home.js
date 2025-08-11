import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-primary text-white py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold">Welcome to Negi Ji Enterprises</h1>
              <p className="lead">
                Your trusted partner for CSC services, printing solutions, and online services.
                We provide comprehensive solutions to meet all your business and personal needs.
              </p>
              <Button as={Link} to="/services" variant="light" size="lg">
                Explore Our Services
              </Button>
            </Col>
            <Col md={6} className="text-center">
              <div className="bg-white bg-opacity-25 p-4 rounded">
                <h3>One Stop Solution</h3>
                <p>For all your digital and printing needs</p>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Services Overview */}
      <Container className="py-5">
        <h2 className="text-center mb-5">Our Services</h2>
        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow">
              <Card.Body className="text-center">
                <div className="bg-primary bg-opacity-10 p-3 rounded-circle d-inline-block mb-3">
                  <i className="fas fa-id-card fa-2x text-primary"></i>
                </div>
                <Card.Title>CSC Services</Card.Title>
                <Card.Text>
                  Government services including Aadhaar, PAN Card, certificates, and more.
                  Fast and reliable service at your doorstep.
                </Card.Text>
                <Button as={Link} to="/services" variant="outline-primary">
                  Learn More
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow">
              <Card.Body className="text-center">
                <div className="bg-success bg-opacity-10 p-3 rounded-circle d-inline-block mb-3">
                  <i className="fas fa-print fa-2x text-success"></i>
                </div>
                <Card.Title>Printing Solutions</Card.Title>
                <Card.Text>
                  High-quality printing services for business cards, banners, wedding cards,
                  and all types of promotional materials.
                </Card.Text>
                <Button as={Link} to="/services" variant="outline-success">
                  Learn More
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow">
              <Card.Body className="text-center">
                <div className="bg-info bg-opacity-10 p-3 rounded-circle d-inline-block mb-3">
                  <i className="fas fa-globe fa-2x text-info"></i>
                </div>
                <Card.Title>Online Solutions</Card.Title>
                <Card.Text>
                  Website development, digital marketing, SEO, and complete online
                  presence management for your business.
                </Card.Text>
                <Button as={Link} to="/services" variant="outline-info">
                  Learn More
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Why Choose Us */}
      <div className="bg-light py-5">
        <Container>
          <h2 className="text-center mb-5">Why Choose Negi Ji Enterprises?</h2>
          <Row>
            <Col md={3} className="text-center mb-4">
              <div className="bg-primary text-white p-3 rounded-circle d-inline-block mb-3">
                <i className="fas fa-clock fa-2x"></i>
              </div>
              <h5>Fast Service</h5>
              <p>Quick turnaround time for all services</p>
            </Col>
            <Col md={3} className="text-center mb-4">
              <div className="bg-success text-white p-3 rounded-circle d-inline-block mb-3">
                <i className="fas fa-shield-alt fa-2x"></i>
              </div>
              <h5>Reliable</h5>
              <p>Trusted by thousands of customers</p>
            </Col>
            <Col md={3} className="text-center mb-4">
              <div className="bg-info text-white p-3 rounded-circle d-inline-block mb-3">
                <i className="fas fa-handshake fa-2x"></i>
              </div>
              <h5>Professional</h5>
              <p>Expert team with years of experience</p>
            </Col>
            <Col md={3} className="text-center mb-4">
              <div className="bg-warning text-white p-3 rounded-circle d-inline-block mb-3">
                <i className="fas fa-star fa-2x"></i>
              </div>
              <h5>Quality</h5>
              <p>Best quality at competitive prices</p>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Home; 