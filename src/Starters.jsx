import React from 'react';
import './Starters.css';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, incrementQuantity, decrementQuantity } from './CartSlice';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Starters() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart || []);

  const ratings = { 401: 4.8, 402: 4.9, 403: 4.8, 404: 4.5, 405: 4.7, 406: 4.6, 407: 4.7, 408: 4.8, 409: 4.5, 410: 4.9, 411: 4.6, 412: 4.7, 413: 4.5, 414: 4.8, 415: 4.6, 416: 4.7, 417: 4.4, 418: 4.8, 419: 4.6, 420: 4.5, 421: 4.6, 422: 4.9, 423: 4.7, 424: 4.8, 425: 4.6 };
  const ratingCounts = { 401: 850, 402: 920, 403: 880, 404: 410, 405: 670, 406: 540, 407: 720, 408: 780, 409: 390, 410: 960, 411: 520, 412: 640, 413: 480, 414: 810, 415: 430, 416: 620, 417: 350, 418: 760, 419: 560, 420: 470, 421: 510, 422: 890, 423: 630, 424: 840, 425: 450 };

  const starterItems = [
    { id: 401, name: "Paneer Tikka", category: "Veg Starter", price: 220, description: "Smoky paneer cubes marinated in curd and spices, grilled in tandoor.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 402, name: "Chicken Tikka", category: "Non-Veg Starter", price: 260, description: "Juicy chicken tikka with mint chutney and onion rings.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 403, name: "Tandoori Chicken", category: "Non-Veg Starter", price: 280, description: "Classic tandoori chicken, charred and juicy.", image: "https://images.unsplash.com/photo-1594221708779-94832f4320d1?w=500" },
    { id: 404, name: "Veg Spring Rolls", category: "Veg Starter", price: 130, description: "Crispy spring rolls stuffed with seasoned vegetables.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=500" },
    { id: 405, name: "Chicken Wings", category: "Non-Veg Starter", price: 240, description: "Spicy grilled chicken wings with BBQ sauce.", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500" },
    { id: 406, name: "French Fries", category: "Veg Starter", price: 100, description: "Golden crispy fries with peri peri masala.", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500" },
    { id: 407, name: "Veg Momos", category: "Veg Starter", price: 90, description: "Steamed veg momos with spicy red chutney.", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500" },
    { id: 408, name: "Chicken Momos", category: "Non-Veg Starter", price: 120, description: "Steamed chicken momos with fiery chutney.", image: "https://images.unsplash.com/photo-1625398407796-82650a8c135f?w=500" },
    { id: 409, name: "Hara Bhara Kebab", category: "Veg Starter", price: 160, description: "Green kebab made with spinach, peas and potato.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500" },
    { id: 410, name: "Chicken 65", category: "Non-Veg Starter", price: 250, description: "Fiery South Indian Chicken 65 with curry leaves.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 411, name: "Chilli Paneer", category: "Veg Starter", price: 190, description: "Indo-Chinese chilli paneer with capsicum.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 412, name: "Chilli Chicken", category: "Non-Veg Starter", price: 240, description: "Spicy chilli chicken, dry style.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 413, name: "Gobi Manchurian", category: "Veg Starter", price: 150, description: "Crispy gobi tossed in Manchurian sauce.", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 414, name: "Chicken Lollipop", category: "Non-Veg Starter", price: 260, description: "Crispy chicken lollipop with schezwan sauce.", image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=500" },
    { id: 415, name: "Corn Cheese Balls", category: "Veg Starter", price: 140, description: "Golden cheese balls with sweet corn.", image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500" },
    { id: 416, name: "Fish Fingers", category: "Non-Veg Starter", price: 270, description: "Crispy fish fingers with tartar sauce.", image: "https://images.unsplash.com/photo-1535140728325-a4d3707eee61?w=500" },
    { id: 417, name: "Masala Papad", category: "Veg Starter", price: 60, description: "Roasted papad with onion, tomato and masala.", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500" },
    { id: 418, name: "Chicken Shawarma", category: "Non-Veg Starter", price: 150, description: "Juicy shawarma roll with garlic sauce.", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500" },
    { id: 419, name: "Paneer 65", category: "Veg Starter", price: 200, description: "Spicy paneer 65, crispy and tangy.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500" },
    { id: 420, name: "Chicken Nuggets", category: "Non-Veg Starter", price: 180, description: "Crispy chicken nuggets with mayo dip.", image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=500" },
    { id: 421, name: "Aloo Tikki", category: "Veg Starter", price: 80, description: "Crispy aloo tikki with chutneys.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500" },
    { id: 422, name: "Seekh Kebab", category: "Non-Veg Starter", price: 290, description: "Charcoal grilled mutton seekh kebab.", image: "https://images.unsplash.com/photo-1594221708779-94832f4320d1?w=500" },
    { id: 423, name: "Mushroom Tikka", category: "Veg Starter", price: 210, description: "Tandoori mushroom tikka with peppers.", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500" },
    { id: 424, name: "Prawn Fry", category: "Non-Veg Starter", price: 300, description: "Crispy prawn fry with lemon and pepper.", image: "https://images.unsplash.com/photo-1559742811-822873691df8?w=500" },
    { id: 425, name: "Cheese Corn Nuggets", category: "Veg Starter", price: 150, description: "Cheesy corn nuggets, kids favourite.", image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500" }
  ];

  return (
    <div className="starters-container">
      <ToastContainer position="bottom-center" autoClose={2000} />
      <h2>🍢 Starters</h2>
      <p>Crispy, juicy and tasty starters to begin your meal</p>
      <div className="starters-grid">
        {starterItems.map((item) => {
          const cartItem = cartItems.find((cartItem) => cartItem.name === item.name);
          return (
            <div className="starters-card" key={item.id}>
              <img src={item.image} alt={item.name} loading="lazy" />
              <span className="starter-badge">{item.category}</span>
              <div className="starters-info">
                <h3>{item.name}</h3>
                <div className="food-rating">
                  <span className="star">⭐ {ratings[item.id]}</span>
                  <span className="rating-text">({ratingCounts[item.id]} ratings)</span>
                  <span>• 15-20 min</span>
                </div>
                <p>{item.description}</p>
                <div className="starters-bottom"><h3>₹{item.price}</h3></div>
              </div>
              <div className="starters-actions">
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
export default Starters;