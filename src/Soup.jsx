import React from 'react';
import './Soup.css';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, incrementQuantity, decrementQuantity } from './CartSlice';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Soup() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart || []);

  const ratings = { 201: 4.7, 202: 4.6, 203: 4.8, 204: 4.7, 205: 4.5, 206: 4.8, 207: 4.7, 208: 4.6, 209: 4.8, 210: 4.7, 211: 4.5, 212: 4.6, 213: 4.8, 214: 4.7, 215: 4.5, 216: 4.6, 217: 4.8, 218: 4.7, 219: 4.6, 220: 4.8, 221: 4.5, 222: 4.7, 223: 4.6, 224: 4.7, 225: 4.8 };
  const ratingCounts = { 201: 780, 202: 620, 203: 840, 204: 710, 205: 480, 206: 860, 207: 720, 208: 640, 209: 890, 210: 730, 211: 460, 212: 580, 213: 820, 214: 690, 215: 470, 216: 560, 217: 880, 218: 740, 219: 610, 220: 850, 221: 490, 222: 720, 223: 580, 224: 660, 225: 810 };

  const soupItems = [
    { id: 201, name: "Tomato Soup", category: "Classic", price: 90, description: "Creamy tomato soup with basil and butter.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 202, name: "Sweet Corn Soup", category: "Chinese", price: 110, description: "Sweet corn soup with crunchy vegetables.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 203, name: "Manchow Soup", category: "Chinese", price: 120, description: "Spicy Indo-Chinese soup with crispy noodles.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 204, name: "Hot & Sour Soup", category: "Chinese", price: 120, description: "Hot and sour soup with mushrooms and veggies.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 205, name: "Veg Clear Soup", category: "Healthy", price: 100, description: "Light clear soup with fresh vegetables.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 206, name: "Mushroom Soup", category: "Creamy", price: 140, description: "Cream of mushroom soup with garlic bread.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 207, name: "Chicken Soup", category: "Non-Veg", price: 160, description: "Hot chicken soup with herbs and pepper.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 208, name: "Chicken Corn Soup", category: "Non-Veg", price: 170, description: "Chicken and sweet corn in creamy broth.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 209, name: "Mutton Soup", category: "Non-Veg", price: 200, description: "Spicy mutton soup, South Indian style.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 210, name: "Rasam Soup", category: "South Indian", price: 80, description: "Tangy tomato rasam with pepper and cumin.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500" },
    { id: 211, name: "Lemon Coriander Soup", category: "Healthy", price: 110, description: "Fresh lemon and coriander clear soup.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 212, name: "Minestrone Soup", category: "Italian", price: 150, description: "Italian vegetable soup with pasta and beans.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 213, name: "Pumpkin Soup", category: "Creamy", price: 130, description: "Creamy pumpkin soup with roasted seeds.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 214, name: "Broccoli Soup", category: "Healthy", price: 140, description: "Healthy broccoli and cheese soup.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500" },
    { id: 215, name: "Spinach Soup", category: "Healthy", price: 110, description: "Palak soup with garlic and cream.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500" },
    { id: 216, name: "Egg Drop Soup", category: "Chinese", price: 120, description: "Silky egg drop soup with spring onion.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 217, name: "Seafood Soup", category: "Non-Veg", price: 220, description: "Mixed seafood soup with lemon and herbs.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 218, name: "Corn Chowder", category: "Creamy", price: 150, description: "Thick corn chowder with potato and cream.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 219, name: "French Onion Soup", category: "Classic", price: 160, description: "Caramelised onion soup with cheese toast.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 220, name: "Chicken Manchow Soup", category: "Chinese", price: 170, description: "Spicy chicken manchow with crispy noodles.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 221, name: "Veg Noodle Soup", category: "Chinese", price: 130, description: "Noodle soup with vegetables and soya sauce.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 222, name: "Chicken Noodle Soup", category: "Non-Veg", price: 180, description: "Chicken noodle soup, comfort in a bowl.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 223, name: "Beetroot Soup", category: "Healthy", price: 120, description: "Beetroot soup with coconut and spices.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500" },
    { id: 224, name: "Carrot Ginger Soup", category: "Healthy", price: 120, description: "Carrot and ginger soup, light and tasty.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" },
    { id: 225, name: "Cream of Potato Soup", category: "Creamy", price: 130, description: "Creamy potato soup with cheese and herbs.", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500" }
  ];

  return (
    <div className="soup-container">
      <ToastContainer position="bottom-center" autoClose={2000} />
      <h2>🍲 Soups</h2>
      <p>Hot, healthy and delicious soups for every mood</p>
      <div className="soup-grid">
        {soupItems.map((item) => {
          const cartItem = cartItems.find((cartItem) => cartItem.name === item.name);
          return (
            <div className="soup-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="soup-info">
                <h3>{item.name}</h3>
                <div className="food-rating">
                  <span className="star">⭐ {ratings[item.id]}</span>
                  <span className="rating-text">({ratingCounts[item.id]} ratings)</span>
                  <span>• 15-20 min</span>
                </div>
                <span className="soup-category">{item.category}</span>
                <p>{item.description}</p>
                <div className="soup-bottom"><h3>₹{item.price}</h3></div>
              </div>
              <div className="soup-actions">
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
export default Soup;