import pizzaImage from '../../assets/images/home/pizza.png';
import broastimage from '../../assets/images/home/broast.png';
import chickenImage from '../../assets/images/home/chiken.png';
import burgerImage from '../../assets/images/home/burger.png';
import dessertImage from '../../assets/images/home/desserts.png';
import sandImage from '../../assets/images/home/sandwiches.png';
import pastaImage from '../../assets/images/home/pasta.png';
import shakesImage from '../../assets/images/home/shakes.png';


const foodItems = [
  {
    id: 1,
    name: 'Pizza',
    count: '15 Restaurants Products',
    image: pizzaImage, // Adjusted path to match the assets structure
  },
  {
    id: 2,
    name: 'Broast',
    count: '4 Restaurants Products',
    image: broastimage,
  },
  {
    id: 3,
    name: 'Chicken',
    count: '7 Restaurants Products',
    image: chickenImage,
  },
  {
    id: 4,
    name: 'Burgers',
    count: '20 Restaurants Products',
    image: burgerImage,
  },
  {
    id: 5,
    name: 'Dessert',
    count: '10 Restaurants Products',
    image: dessertImage,
  },
  {
    id: 6,
    name: 'Wraps',
    count: '9 Restaurants Products',
    image: sandImage,
  },
  {
    id: 7,
    name: 'Pasta',
    count: '11 Restaurants Products',
    image: pastaImage,
  },
  {
    id: 8,
    name: 'Chocolate',
    count: '6 Restaurants Products',
    image: shakesImage ,
  },
];

const TopFoodMenu = () => {
  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h6 className="text-uppercase text-muted">Top Food</h6>
        <h2 className="fw-bold">Restaurant Menu</h2>
      </div>

      <div className="row g-4 justify-content-center">
        {foodItems.map((item) => (
          <div className="col-6 col-md-3 text-center" key={item.id}>
            <img
              src={item.image}
              alt={item.name}
              className="img-fluid mb-3"
              style={{ maxHeight: '120px', objectFit: 'contain' }}
            />
            <h5 className="fw-semibold">{item.name}</h5>
            <p className="text-muted small">{item.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopFoodMenu;
