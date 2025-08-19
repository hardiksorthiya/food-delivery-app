// Footer.jsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPinterestP,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-light text-dark pt-5 pb-4 mt-5 border-top">
      <Container>
        {/* App Download */}
        <Row className="mb-4 text-center">
          <Col>
            <h6 className="fw-semibold mb-3">
              For better experience, download the app now
            </h6>
            <div className="d-flex justify-content-center gap-3">
              <a href="#">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Google Play"
                  className="img-fluid"
                  style={{ maxHeight: "50px" }}
                />
              </a>
              <a href="#">
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="App Store"
                  className="img-fluid"
                  style={{ maxHeight: "50px" }}
                />
              </a>
            </div>
          </Col>
        </Row>

        {/* Footer Content */}
        <Row className="text-start">
          {/* Brand */}
          <Col md={2} className="mb-4">
            <h4 className="fw-bold text-warning">🍴 Foodies</h4>
            <p className="small text-muted mb-0">© 2025 Foodies Limited</p>
          </Col>

          {/* Company */}
          <Col md={2} className="mb-4">
            <h6 className="fw-bold">Company</h6>
            <ul className="list-unstyled text-muted">
              <li>About Us</li>
              <li>Careers</li>
              <li>Team</li>
              <li>Foodies One</li>
              <li>Foodies Dineout</li>
            </ul>
          </Col>

          {/* Contact */}
          <Col md={2} className="mb-4">
            <h6 className="fw-bold">Contact Us</h6>
            <ul className="list-unstyled text-muted">
              <li>Help & Support</li>
              <li>Partner with Us</li>
              <li>Ride with Us</li>
            </ul>
          </Col>

          {/* Available in */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold">Available In</h6>
            <ul className="list-unstyled text-muted">
              <li>Bangalore</li>
              <li>Hyderabad</li>
              <li>Mumbai</li>
              <li>Delhi</li>
              <li>Pune</li>
            </ul>
          </Col>

          {/* Life & Legal */}
          <Col md={3} className="mb-4">
            <h6 className="fw-bold">Life at Foodies</h6>
            <ul className="list-unstyled text-muted">
              <li>Explore with Foodies</li>
              <li>Foodies News</li>
              <li>Snackables</li>
            </ul>

            <h6 className="fw-bold mt-3">Legal</h6>
            <ul className="list-unstyled text-muted">
              <li>Terms & Conditions</li>
              <li>Cookie Policy</li>
            </ul>

            {/* Social Links */}
            <div className="d-flex gap-3 mt-3">
              <a href="#"><FaLinkedinIn /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaPinterestP /></a>
              <a href="#"><FaTwitter /></a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
