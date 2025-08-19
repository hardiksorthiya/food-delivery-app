// DeliverySection.jsx
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

const DeliverySection = () => {
  return (
    <section className="bg-white py-5">
      <Container>
        <Row className="align-items-center justify-content-between g-5">
          
          {/* Left Content */}
          <Col md={6}>
            <p className="text-warning fw-semibold text-uppercase">
              Dine In or Take Away
            </p>
            <h2 className="display-5 fw-bold text-dark lh-base">
              Get Your Order 24/7 Right At <br /> Your Doorsteps
            </h2>
            <p className="text-muted">
              Plant-based diets may offer an advantage over those that are not
              plant based with respect to prevention and management of diabetes.
              The Adventist health studies found that vegetarians have
              approximately half the risk of developing diabetes.
            </p>

            {/* Buttons */}
            <div className="d-flex gap-3 mt-4">
              <Button variant="warning" className="fw-semibold px-4 py-2 shadow">
                Order Food
              </Button>
              <Button variant="dark" className="fw-semibold px-4 py-2 shadow">
                Search Now
              </Button>
            </div>
          </Col>

          {/* Right Image */}
          <Col md={6} className="text-center">
            <img
              src="https://marketplace.foodotawp.com/wp-content/uploads/2021/05/Online-delivery-1.png"
              alt="Food Delivery"
              className="img-fluid shadow-lg delivery-animate"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default DeliverySection;
