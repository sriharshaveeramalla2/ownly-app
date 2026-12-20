import React from 'react';
import './Nonveg.css';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, incrementQuantity, decrementQuantity } from './CartSlice';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Nonveg() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);

  const ratings = { 1: 4.9, 2: 4.7, 3: 4.8, 4: 4.6, 5: 4.5, 6: 4.4, 7: 4.9, 8: 4.6, 9: 4.7, 10: 4.5, 11: 4.6, 12: 4.7, 13: 4.8, 14: 4.7, 15: 4.6, 16: 4.5, 17: 4.4, 18: 4.8, 19: 4.7, 20: 4.5, 21: 4.9, 22: 4.6, 23: 4.7, 24: 4.5, 25: 4.6 };
  const ratingCounts = { 1: 1250, 2: 890, 3: 1100, 4: 720, 5: 540, 6: 480, 7: 980, 8: 620, 9: 750, 10: 410, 11: 580, 12: 690, 13: 820, 14: 760, 15: 590, 16: 430, 17: 380, 18: 840, 19: 710, 20: 460, 21: 990, 22: 630, 23: 670, 24: 520, 25: 440 };

  const nonvegItems = [
    { id: 1, name: "Chicken Biryani", category: "Rice", price: 2, description: "Hyderabadi dum biryani with spicy chicken.", image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500" },
    { id: 2, name: "Chicken 65", category: "Starters", price: 180, description: "Crispy fried chicken tossed with spices.", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500" },
    { id: 3, name: "Butter Chicken", category: "North Indian", price: 250, description: "Chicken cooked in rich creamy tomato gravy.", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 4, name: "Chicken Tandoori", category: "Grilled", price: 280, description: "Smoky chicken marinated with Indian spices.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 5, name: "Chicken Fried Rice", category: "Chinese", price: 160, description: "Fried rice mixed with chicken and vegetables.", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 6, name: "Chicken Noodles", category: "Chinese", price: 150, description: "Delicious noodles with chicken and vegetables.", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500" },
    { id: 7, name: "Mutton Biryani", category: "Rice", price: 300, description: "Traditional dum biryani with tender mutton.", image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500" },
    { id: 8, name: "Fish Fry", category: "Seafood", price: 200, description: "Fish marinated with spices and shallow fried.", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
    { id: 9, name: "Prawn Masala", category: "Seafood", price: 260, description: "Juicy prawns cooked in spicy masala gravy.", image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500" },
    { id: 10, name: "Egg Curry", category: "Egg", price: 120, description: "Boiled eggs cooked in spicy onion tomato gravy.", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500" },
    { id: 11, name: "Chicken Lollipop", category: "Starters", price: 190, description: "Crispy chicken wings with spicy coating.", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500" },
    { id: 12, name: "Chicken Shawarma", category: "Arabian", price: 140, description: "Juicy chicken wrapped with sauces and vegetables.", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500" },
    { id: 13, name: "Chicken Kebab", category: "Grilled", price: 220, description: "Tender grilled chicken with aromatic spices.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 14, name: "Mutton Curry", category: "North Indian", price: 280, description: "Slow cooked mutton in rich spicy gravy.", image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500" },
    { id: 15, name: "Fish Biryani", category: "Rice", price: 240, description: "Flavourful basmati rice with spiced fish.", image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500" },
    { id: 16, name: "Chicken Burger", category: "Fast Food", price: 170, description: "Crispy chicken patty with cheese and lettuce.", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500" },
    { id: 17, name: "Egg Fried Rice", category: "Chinese", price: 130, description: "Fried rice tossed with scrambled eggs.", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500" },
    { id: 18, name: "Chilli Chicken", category: "Chinese", price: 190, description: "Chicken pieces tossed in spicy chilli sauce.", image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500" },
    { id: 19, name: "Prawn Fry", category: "Seafood", price: 250, description: "Crispy prawns fried with traditional spices.", image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=500" },
    { id: 20, name: "Chicken Pasta", category: "Italian", price: 210, description: "Creamy pasta with chicken and herbs.", image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500" },
    { id: 21, name: "Chicken Tikka", category: "Starters", price: 230, description: "Boneless chicken grilled with tikka masala.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500" },
    { id: 22, name: "Fish Curry", category: "Seafood", price: 200, description: "Fresh fish cooked in tangy spicy gravy.", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500" },
    { id: 23, name: "Mutton Keema", category: "Indian", price: 240, description: "Minced mutton cooked with onions and spices.", image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500" },
    { id: 24, name: "Chicken Momos", category: "Tibetan", price: 130, description: "Steamed dumplings stuffed with seasoned chicken.", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500" },
    { id: 25, name: "Egg Dosa", category: "South Indian", price: 90, description: "Crispy dosa topped with egg and spices.", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500" }
  ];

  return (
    <div className="nonveg-container">
      <ToastContainer position="bottom-center" autoClose={2000} />
      <h2>🍗 Non-Veg Items</h2>
      <p>Delicious chicken, mutton, fish and egg recipes</p>
      <div className="nonveg-grid">
        {nonvegItems.map((item) => {
          const cartItem = cartItems.find((cartItem) => cartItem.name === item.name);
          return (
            <div className="nonveg-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="nonveg-info">
                <h3>{item.name}</h3>
                <div className="food-rating">
                  <span className="star">⭐ {ratings[item.id]}</span>
                  <span className="rating-text">({ratingCounts[item.id]} ratings)</span>
                  <span>• 15-20 min</span>
                </div>
                <span className="nonveg-category">{item.category}</span>
                <p>{item.description}</p>
                <div className="nonveg-bottom"><h3>₹{item.price}</h3></div>
              </div>
              <div className="nonveg-actions">
                <button onClick={() => { dispatch(addToCart(item)); toast.success(`Product ${item.name} added to cart successfully!`); }}>Add to Cart</button>
                {cartItem && (
                  <div className="quantity-controls">
                    <button onClick={() => dispatch(decrementQuantity(item))}>−</button>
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
export default Nonveg;