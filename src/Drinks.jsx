import React from 'react';
import './Drinks.css';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, incrementQuantity, decrementQuantity } from './CartSlice';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Drinks() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart || []);

  const ratings = { 301: 4.7, 302: 4.8, 303: 4.6, 304: 4.5, 305: 4.9, 306: 4.6, 307: 4.8, 308: 4.6, 309: 4.7, 310: 4.8, 311: 4.9, 312: 4.7, 313: 4.8, 314: 4.6, 315: 4.5, 316: 4.6, 317: 4.8, 318: 4.9, 319: 4.7, 320: 4.8, 321: 4.7, 322: 4.8, 323: 4.9, 324: 4.8, 325: 4.6 };
  const ratingCounts = { 301: 780, 302: 850, 303: 640, 304: 520, 305: 980, 306: 610, 307: 840, 308: 590, 309: 680, 310: 820, 311: 910, 312: 700, 313: 790, 314: 580, 315: 540, 316: 560, 317: 860, 318: 930, 319: 720, 320: 810, 321: 690, 322: 770, 323: 920, 324: 830, 325: 600 };

  const drinkItems = [
    { id: 301, name: "Cold Coffee", category: "Coffee", price: 100, description: "Chilled coffee blended with milk and ice.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500" },
    { id: 302, name: "Mango Juice", category: "Juice", price: 90, description: "Fresh mango juice, sweet and pulpy.", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },
    { id: 303, name: "Orange Juice", category: "Juice", price: 80, description: "Freshly squeezed orange juice.", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },
    { id: 304, name: "Lemon Soda", category: "Soda", price: 60, description: "Sweet and salty lemon soda, chilled.", image: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=500" },
    { id: 305, name: "Masala Chai", category: "Tea", price: 40, description: "Hot masala chai with ginger and cardamom.", image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500" },
    { id: 306, name: "Green Tea", category: "Tea", price: 50, description: "Healthy green tea with lemon and honey.", image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500" },
    { id: 307, name: "Cappuccino", category: "Coffee", price: 120, description: "Hot cappuccino with creamy foam.", image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500" },
    { id: 308, name: "Iced Tea", category: "Tea", price: 90, description: "Chilled lemon iced tea.", image: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=500" },
    { id: 309, name: "Banana Shake", category: "Shake", price: 100, description: "Banana milkshake with honey.", image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500" },
    { id: 310, name: "Chocolate Shake", category: "Shake", price: 130, description: "Thick chocolate shake with ice cream.", image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500" },
    { id: 311, name: "Oreo Shake", category: "Shake", price: 150, description: "Oreo shake with whipped cream.", image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500" },
    { id: 312, name: "Watermelon Juice", category: "Juice", price: 80, description: "Fresh watermelon juice, cool and tasty.", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },
    { id: 313, name: "Pomegranate Juice", category: "Juice", price: 110, description: "Fresh pomegranate juice, rich in iron.", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500" },
    { id: 314, name: "Coca Cola", category: "Cold Drink", price: 50, description: "Chilled Coca Cola bottle.", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500" },
    { id: 315, name: "Sprite", category: "Cold Drink", price: 50, description: "Chilled Sprite, lemon flavour.", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500" },
    { id: 316, name: "Pepsi", category: "Cold Drink", price: 50, description: "Chilled Pepsi bottle.", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500" },
    { id: 317, name: "Lassi", category: "Indian Drink", price: 90, description: "Sweet punjabi lassi with malai.", image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=500" },
    { id: 318, name: "Mango Lassi", category: "Indian Drink", price: 110, description: "Mango lassi with curd and mango pulp.", image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=500" },
    { id: 319, name: "Badam Milk", category: "Indian Drink", price: 120, description: "Hot badam milk with saffron and nuts.", image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500" },
    { id: 320, name: "Tender Coconut", category: "Natural", price: 60, description: "Fresh tender coconut water.", image: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=500" },
    { id: 321, name: "Mojito", category: "Mocktail", price: 140, description: "Virgin mint mojito, cool and fresh.", image: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=500" },
    { id: 322, name: "Blue Lagoon", category: "Mocktail", price: 160, description: "Blue lagoon mocktail with soda.", image: "https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=500" },
    { id: 323, name: "KitKat Shake", category: "Shake", price: 160, description: "KitKat shake with chocolate and cream.", image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500" },
    { id: 324, name: "Strawberry Shake", category: "Shake", price: 140, description: "Strawberry milkshake with real berries.", image: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=500" },
    { id: 325, name: "Buttermilk", category: "Indian Drink", price: 50, description: "Spiced buttermilk, cool and healthy.", image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=500" }
  ];

  return (
    <div className="drinks-container">
      <ToastContainer position="bottom-center" autoClose={2000} />
      <h2>🥤 Cool Drinks</h2>
      <p>Fresh, chilled and delicious drinks for every mood</p>
      <div className="drinks-grid">
        {drinkItems.map((item) => {
          const cartItem = cartItems.find((cartItem) => cartItem.name === item.name);
          return (
            <div className="drinks-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="drinks-info">
                <h3>{item.name}</h3>
                <div className="food-rating">
                  <span className="star">⭐ {ratings[item.id]}</span>
                  <span className="rating-text">({ratingCounts[item.id]} ratings)</span>
                  <span>• 15-20 min</span>
                </div>
                <span className="drinks-category">{item.category}</span>
                <p>{item.description}</p>
                <div className="drinks-bottom"><h3>₹{item.price}</h3></div>
              </div>
              <div className="drinks-actions">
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
export default Drinks;