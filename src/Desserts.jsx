import React from 'react';
import './Desserts.css';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, incrementQuantity, decrementQuantity } from './CartSlice';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Desserts() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart || []);

  const ratings = { 101: 4.9, 102: 4.8, 103: 4.9, 104: 4.7, 105: 4.8, 106: 4.9, 107: 4.7, 108: 4.8, 109: 4.9, 110: 4.8, 111: 4.7, 112: 4.8, 113: 4.7, 114: 4.8, 115: 4.7, 116: 4.9, 117: 4.8, 118: 4.7, 119: 4.8, 120: 4.7, 121: 4.8, 122: 4.9, 123: 4.6, 124: 4.8, 125: 4.7 };
  const ratingCounts = { 101: 980, 102: 890, 103: 1020, 104: 760, 105: 840, 106: 950, 107: 720, 108: 810, 109: 930, 110: 790, 111: 680, 112: 740, 113: 660, 114: 780, 115: 700, 116: 990, 117: 820, 118: 690, 119: 760, 120: 710, 121: 770, 122: 940, 123: 580, 124: 800, 125: 690 };

  const dessertItems = [
    { id: 101, name: "Chocolate Brownie", category: "Brownie", price: 120, description: "Warm fudgy brownie with chocolate sauce.", image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=500" },
    { id: 102, name: "Gulab Jamun", category: "Indian Sweet", price: 90, description: "Soft khoya dumplings soaked in sugar syrup.", image: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=500" },
    { id: 103, name: "Chocolate Cake", category: "Cake", price: 180, description: "Rich chocolate sponge with creamy frosting.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" },
    { id: 104, name: "Vanilla Ice Cream", category: "Ice Cream", price: 100, description: "Classic vanilla scoop with cherry on top.", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 105, name: "Rasmalai", category: "Indian Sweet", price: 110, description: "Soft paneer discs in saffron milk.", image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=500" },
    { id: 106, name: "Red Velvet Cake", category: "Cake", price: 220, description: "Soft red velvet with cream cheese frosting.", image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=500" },
    { id: 107, name: "Butterscotch Ice Cream", category: "Ice Cream", price: 120, description: "Creamy butterscotch with crunchy praline.", image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=500" },
    { id: 108, name: "Jalebi", category: "Indian Sweet", price: 80, description: "Crispy golden jalebi served hot.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500" },
    { id: 109, name: "Cheesecake", category: "Cake", price: 250, description: "Baked cheesecake with berry topping.", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500" },
    { id: 110, name: "Chocolate Ice Cream", category: "Ice Cream", price: 130, description: "Double chocolate scoop with choco chips.", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 111, name: "Kheer", category: "Indian Sweet", price: 100, description: "Rice pudding cooked in milk with dry fruits.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 112, name: "Cupcake", category: "Cake", price: 90, description: "Soft cupcake with butter cream swirl.", image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500" },
    { id: 113, name: "Falooda", category: "Cold Dessert", price: 140, description: "Rose falooda with ice cream and basil seeds.", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 114, name: "Donuts", category: "Bakery", price: 110, description: "Glazed donuts with chocolate and sprinkles.", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500" },
    { id: 115, name: "Rasgulla", category: "Indian Sweet", price: 90, description: "Spongy rasgulla in light sugar syrup.", image: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=500" },
    { id: 116, name: "Choco Lava Cake", category: "Cake", price: 150, description: "Molten chocolate cake served hot.", image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=500" },
    { id: 117, name: "Mango Ice Cream", category: "Ice Cream", price: 130, description: "Fresh mango scoop with mango pieces.", image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=500" },
    { id: 118, name: "Pancakes", category: "Bakery", price: 160, description: "Fluffy pancakes with honey and butter.", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500" },
    { id: 119, name: "Carrot Halwa", category: "Indian Sweet", price: 120, description: "Gajar ka halwa with ghee and dry fruits.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 120, name: "Waffles", category: "Bakery", price: 170, description: "Crispy waffles with chocolate and nuts.", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500" },
    { id: 121, name: "Kulfi", category: "Ice Cream", price: 100, description: "Traditional malai kulfi on stick.", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500" },
    { id: 122, name: "Brownie Sundae", category: "Cold Dessert", price: 190, description: "Brownie with ice cream and hot chocolate.", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500" },
    { id: 123, name: "Fruit Salad", category: "Healthy", price: 90, description: "Fresh seasonal fruits with honey.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500" },
    { id: 124, name: "Pudding", category: "Cold Dessert", price: 130, description: "Creamy caramel pudding, chilled.", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500" },
    { id: 125, name: "Mysore Pak", category: "Indian Sweet", price: 100, description: "Soft Mysore pak with pure ghee.", image: "https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?w=500" }
  ];

  return (
    <div className="desserts-container">
      <ToastContainer position="bottom-center" autoClose={2000} />
      <h2>🍰 Desserts</h2>
      <p>Sweet treats to make your day special</p>
      <div className="desserts-grid">
        {dessertItems.map((item) => {
          const cartItem = cartItems.find((cartItem) => cartItem.name === item.name);
          return (
            <div className="desserts-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="desserts-info">
                <h3>{item.name}</h3>
                <div className="food-rating">
                  <span className="star">⭐ {ratings[item.id]}</span>
                  <span className="rating-text">({ratingCounts[item.id]} ratings)</span>
                  <span>• 15-20 min</span>
                </div>
                <span className="desserts-category">{item.category}</span>
                <p>{item.description}</p>
                <div className="desserts-bottom"><h3>₹{item.price}</h3></div>
              </div>
              <div className="desserts-actions">
                <button onClick={() => { dispatch(addToCart(item)); toast.success(`${item.name} added to cart successfully!`); }}>Add to Cart</button>
                {cartItem && (
                  <div className="quantity-controls">
                    <button disabled={Number(cartItem.quantity) <= 1} onClick={() => dispatch(decrementQuantity(item))}>−</button>
                    <span>{cartItem.quantity}</span>
                    <button onClick={() => dispatch(incrementQuantity(item))}>+</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default Desserts;