import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer style={{ background: "#fff", padding: "60px 0 30px" }}>
      <Container>

        {/* TOP FOOTER ROW */}
        <Row className="mb-5">

          <Col md={2} sm={6} className="mb-4">
            <h5 className="fw-bold mb-3" style={{color:"#252B42"}}>Company Info</h5>
            <p className="footer-link">About Us</p>
            <p className="footer-link">Carrier</p>
            <p className="footer-link">We are hiring</p>
            <p className="footer-link">Blog</p>
          </Col>

          <Col md={2} sm={6} className="mb-4">
            <h5 className="fw-bold mb-3" style={{color:"#252B42"}}>Legal</h5>
            <p className="footer-link">About Us</p>
            <p className="footer-link">Carrier</p>
            <p className="footer-link">We are hiring</p>
            <p className="footer-link">Blog</p>
          </Col>

          <Col md={2} sm={6} className="mb-4">
            <h5 className="fw-bold mb-3" style={{color:"#252B42"}}>Features</h5>
            <p className="footer-link">Business Marketing</p>
            <p className="footer-link">User Analytic</p>
            <p className="footer-link">Live Chat</p>
            <p className="footer-link">Unlimited Support</p>
          </Col>

          <Col md={2} sm={6} className="mb-4">
            <h5 className="fw-bold mb-3" style={{color:"#252B42"}}>Resources</h5>
            <p className="footer-link">IOS & Android</p>
            <p className="footer-link">Watch a Demo</p>
            <p className="footer-link">Customers</p>
            <p className="footer-link">API</p>
          </Col>

          <Col md={4} sm={12} className="mb-4">
            <h5 className="fw-bold mb-3" style={{color:"#252B42"}}>Get In Touch</h5>

            <p className="footer-link">
              <FaPhoneAlt color="#7BA66C" className="me-2" /> (480) 555-0103
            </p>

            <p className="footer-link">
              <FaMapMarkerAlt color="#7BA66C" className="me-2" />
              4517 Washington Ave. Manchester, Kentucky 39495
            </p>

            <p className="footer-link">
              <FaEnvelope color="#7BA66C" className="me-2" />
              debra.holt@example.com
            </p>
          </Col>

        </Row>

        {/* BOTTOM FOOTER
        <div className="text-center pt-3 border-top">
          <p className="mb-2" style={{ color: "#737373" }}>
            Made With Love By Figmaland All Right Reserved
          </p>

          {/* SOCIALS */}
          {/* <div>
            <FaInstagram className="footer-icon" />
            <FaFacebookF className="footer-icon" />
            <FaTwitter className="footer-icon" />
          </div>
        </div> */} 

      </Container>

      {/* INLINE CSS FOR QUICK USE */}
      <style jsx="true">{`
        .footer-link {
          color: #737373;
          margin: 0;
          line-height: 26px;
          font-size: 14px;
          cursor: pointer;
        }


        .footer-icon {
          font-size: 18px;
          margin: 0 8px;
          color: #7BA66C;
          cursor: pointer;
        }

        .footer-icon:hover {
          opacity: 0.7;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
