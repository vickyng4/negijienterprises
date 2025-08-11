import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <Container>
        <Row>
          <Col md={4} className="mb-3">
            <h5>Negi Ji Enterprises</h5>
            <p className="mb-2">
              Your trusted partner for all CSC services, printing solutions, and online services.
              We provide comprehensive solutions to meet all your business and personal needs.
            </p>
            <div>
              <a href="#" className="text-white me-3">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-white me-3">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-white me-3">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-white">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </Col>
          <Col md={4} className="mb-3">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/services" className="text-white text-decoration-none">Services</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
              <li><a href="#" className="text-white text-decoration-none">About Us</a></li>
            </ul>
          </Col>
          <Col md={4} className="mb-3">
            <h5>Contact Info</h5>
            <p className="mb-1">
              <i className="fas fa-map-marker-alt me-2"></i>
              Main Market, Near Bus Stand
            </p>
            <p className="mb-1">
              <i className="fas fa-phone me-2"></i>
              +91 8979154730, +91 8057343630
            </p>
            <p className="mb-1">
              <i className="fas fa-envelope me-2"></i>
              info@negiji.com
            </p>
            <p className="mb-0">
              <i className="fas fa-clock me-2"></i>
              Mon-Sat: 9AM-7PM
            </p>
          </Col>
        </Row>
        <hr className="my-3" />
        <Row>
          <Col className="text-center">
            <p className="mb-0">
              © 2024 Negi Ji Enterprises. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer; 