
const foodItems = [
  {
    id: 1,
    name: 'Pizza',
    count: '15 Restaurants Products',
    image: 'https://cdn-icons-png.flaticon.com/512/3595/3595455.png',
  },
  {
    id: 2,
    name: 'Broast',
    count: '4 Restaurants Products',
    image: 'https://cdn-icons-png.flaticon.com/512/2705/2705104.png',
  },
  {
    id: 3,
    name: 'Chicken',
    count: '7 Restaurants Products',
    image: 'https://cdn-icons-png.flaticon.com/512/657/657977.png',
  },
  {
    id: 4,
    name: 'Burgers',
    count: '20 Restaurants Products',
    image: 'https://cdn-icons-png.flaticon.com/512/1046/1046784.png',
  },
  {
    id: 5,
    name: 'Dessert',
    count: '10 Restaurants Products',
    image: 'https://cdn-icons-png.flaticon.com/512/1702/1702109.png',
  },
  {
    id: 6,
    name: 'Wraps',
    count: '9 Restaurants Products',
    image: 'https://cdn-icons-png.flaticon.com/512/2674/2674478.png',
  },
  {
    id: 7,
    name: 'Pasta',
    count: '11 Restaurants Products',
    image: 'https://cdn-icons-png.flaticon.com/512/3480/3480741.png',
  },
  {
    id: 8,
    name: 'Chocolate',
    count: '6 Restaurants Products',
    image: 'https://cdn-icons-png.flaticon.com/512/2541/2541991.png',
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
