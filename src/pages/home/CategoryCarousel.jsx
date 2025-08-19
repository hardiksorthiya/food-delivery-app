import Slider from "react-slick";
import "./../../assets/css/home/CategoryCarousel.css"; // Importing the CSS for the category carousel
import pizzaImage from '../../assets/images/home/pizza.png';
import broastimage from '../../assets/images/home/broast.png';
import chickenImage from '../../assets/images/home/chiken.png';
import burgerImage from '../../assets/images/home/burger.png';
import dessertImage from '../../assets/images/home/desserts.png';
import sandImage from '../../assets/images/home/sandwiches.png';

const categories = [
  {
    id: 1,
    name: "Pizza",
    image: pizzaImage,
  },
  {
    id: 2,
    name: "Biryani",
    image: broastimage,
  },
  {
    id: 3,
    name: "Burgers",
    image: chickenImage,
  },
  {
    id: 4,
    name: "Ice Cream",
    image: burgerImage,
  },
  {
    id: 5,
    name: "South Indian",
    image: dessertImage,
  },
  {
    id: 6,
    name: "Chinese",
    image: sandImage,
  },
];

function CategoryCarousel() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 5,
    slidesToScroll: 2,
    autoplay: true,              // ✅ Auto slide
    autoplaySpeed: 2500,         // ✅ Slide interval
    pauseOnHover: true,          // ✅ Stop when hover
    swipeToSlide: true,          // ✅ Allow swipe directly to slide
    touchMove: true,             // ✅ Mobile touch support
    arrows: false,               // ✅ Hide arrows (optional)
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 4 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 2 },
      },
    ],
  };

  return (
    <div className="category-carousel container py-5">
      <h2 className="mb-4 fw-bold">What's on your mind?</h2>
      <Slider {...settings}>
        {categories.map((cat) => (
          <div key={cat.id} className="category-item text-center">
            <div className="cat-img">
              <img src={cat.image} alt={cat.name} />
            </div>
            <p className="mt-2">{cat.name}</p>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default CategoryCarousel;
