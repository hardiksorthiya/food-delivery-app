import { useState, useEffect } from "react";
import "./../../assets/css/home/Testimonials.css";

const testimonials = [
  {
    id: 1,
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Alex John Doe",
    role: "Senior Chef",
    logo: "/assets/images/home/organic-logo.png",
  },
  {
    id: 2,
    text: "This platform is amazing. Ordering food is now super easy and quick. Highly recommended!",
    name: "Sophia Wilson",
    role: "Food Blogger",
    logo: "/assets/images/home/organic-logo.png",
  },
  {
    id: 3,
    text: "Excellent customer service and fast delivery. I always get hot and fresh meals.",
    name: "Rahul Sharma",
    role: "Entrepreneur",
    logo: "/assets/images/home/organic-logo.png",
  },
];

const sideImages = [
  "/assets/images/home/client1.jpg",
  "/assets/images/home/client2.jpg",
  "/assets/images/home/client3.jpg",
  "/assets/images/home/client4.jpg",
  "/assets/images/home/client5.jpg",
];

function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="testimonials container py-5">
      <div className="row align-items-center">
        {/* Left Side - Slider */}
        <div className="col-lg-6">
          <h6 className="text-uppercase text-muted">Satisfied Clients</h6>
          <h2 className="fw-bold mb-4">What our clients say</h2>

          <div className="testimonial-card">
            <img
              src={testimonials[current].logo}
              alt="logo"
              className="testimonial-logo mb-3"
            />
            <p className="testimonial-text">{testimonials[current].text}</p>
            <h5 className="mt-3">{testimonials[current].name}</h5>
            <span className="text-muted small">{testimonials[current].role}</span>

            {/* Slider indicators */}
            <div className="indicators mt-3">
              {testimonials.map((_, index) => (
                <span
                  key={index}
                  className={`dot ${index === current ? "active" : ""}`}
                  onClick={() => setCurrent(index)}
                ></span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Client Images */}
        <div className="col-lg-6 d-flex flex-wrap justify-content-center gap-3">
          {sideImages.map((img, index) => (
            <div key={index} className="client-img-box">
              <img src={img} alt="client" className="client-img" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
