import "./../../assets/css/home/Recommended.css";
import mcdImage from "../../assets/images/home/pizza.png";
import bkImage from "../../assets/images/home/broast.png";
import pizzaImage from "../../assets/images/home/pizza.png";
import ajaysImage from "../../assets/images/home/pasta.png";
import sweetsImage from "../../assets/images/home/burger.png";
import kitchenImage from "../../assets/images/home/sandwiches.png";

const recommended = [
  {
    id: 1,
    name: "McDonald's",
    rating: 4.6,
    time: "40-45 mins",
    offer: "FLAT 50% OFF",
    image: mcdImage,
  },
  {
    id: 2,
    name: "Krish Bhog Sweets",
    rating: 4.1,
    time: "45-50 mins",
    offer: "30% OFF up to ₹75",
    image: sweetsImage,
  },
  {
    id: 3,
    name: "HP Kitchen",
    rating: 4.3,
    time: "40-45 mins",
    offer: "Buy 3 Get 1",
    image: kitchenImage,
  },
  {
    id: 4,
    name: "Burger King",
    rating: 4.5,
    time: "40-45 mins",
    offer: "FLAT 50% OFF",
    image: bkImage,
  },
  {
    id: 5,
    name: "Ajay’s",
    rating: 4.5,
     time: "40-45 mins",
    offer: "Get items @ ₹99 only",
    image: ajaysImage,
  },
  {
    id: 6,
    name: "La Pino’z Pizza",
    rating: 4.6,
    time: "40-45 mins",
    offer: "Get items @ ₹99 only",
    image: pizzaImage,
  },
  {
    id: 7,
    name: "La Pino’z Pizza",
    rating: 4.6,
    time: "40-45 mins",
    offer: "Get items @ ₹99 only",
    image: pizzaImage,
  },
  {
    id: 8,
    name: "La Pino’z Pizza",
    rating: 4.6,
    time: "40-45 mins",
    offer: "Get items @ ₹99 only",
    image: pizzaImage,
  },
];

function Recommended() {
  return (
    <div className="recommended container py-5">
      <h2 className="mb-4 fw-bold">Recommended for You</h2>
      <div className="row">
        {recommended.map((item) => (
          <div key={item.id} className="col-6 col-md-4 col-lg-3 mb-4">
            <div className="card restaurant-card h-100">
              <div className="img-wrapper position-relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top"
                />
                {item.offer && (
                  <span className="offer-badge">{item.offer}</span>
                )}
              </div>
              <div className="card-body">
                <h5 className="card-title d-flex justify-content-between align-items-center">
                  {item.name}
                  <span className="rating">⭐ {item.rating}</span>
                </h5>
                <p className="text-muted small mb-0">⏱ {item.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recommended;
