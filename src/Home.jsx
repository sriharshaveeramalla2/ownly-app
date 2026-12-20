import React, { useState } from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
  const [search, setSearch] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [tab, setTab] = useState('All');
  const [mainTab, setMainTab] = useState('Food');
  const [offerFilter, setOfferFilter] = useState('MIN Rs. 100 OFF');
  const [liked, setLiked] = useState({});
  const [cartCount, setCartCount] = useState(0);

  const tabs = ['All', 'Party', '99 Store', 'Offers', 'Food on Train', 'New'];

  const restaurants = [
    { id: 1, name: "Sri Sampoorn...", type: "North Indian", rating: 4.0, time: "35-40 min", offer: "70% OFF", sub: "UPTO ₹140", veg: true, image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600", link: "/veg" },
    { id: 2, name: "Central Birya...", type: "North Indian", rating: 4.0, time: "25-30 min", offer: "70% OFF", sub: "UPTO ₹140", veg: false, image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=600", link: "/nonveg" },
    { id: 3, name: "Spicy Bawarchi", type: "Indian", rating: 3.8, time: "40-45 min", offer: "₹80 OFF", sub: "ABOVE ₹149", veg: false, image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600", link: "/starters" },
    { id: 4, name: "7-Star Hostel Mess", type: "South Indian", rating: 4.8, time: "20-25 min", offer: "50% OFF", sub: "UPTO ₹100", veg: true, image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600", link: "/veg" },
    { id: 5, name: "Hygienic Kitchen", type: "Chinese", rating: 4.5, time: "20-30 min", offer: "60% OFF", sub: "UPTO ₹120", veg: true, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600", link: "/soup" },
    { id: 6, name: "Sweet Paradise", type: "Desserts", rating: 4.7, time: "15-20 min", offer: "40% OFF", sub: "UPTO ₹80", veg: true, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600", link: "/desserts" },
    { id: 7, name: "Cool Drinks Point", type: "Drinks", rating: 4.6, time: "10-15 min", offer: "30% OFF", sub: "UPTO ₹60", veg: true, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600", link: "/drinks" },
    { id: 8, name: "Burger King Hostel", type: "Fast Food", rating: 4.4, time: "20-25 min", offer: "50% OFF", sub: "UPTO ₹100", veg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600", link: "/nonveg" },
  ];

  const filtered = restaurants.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase()) &&
    (!vegOnly || r.veg)
  );

  const toggleLike = (id) => setLiked(prev => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="zomato-home">

      {/* TOP - DARK GREEN */}
      <div className="zomato-top">
        <div className="logo-row">
          <div className="logo-left">
            <span className="logo-icon">🍲</span>
            <div>
              <h2>7-Star Hostel Food</h2>
              <p>100% Hygienic • Just Like Home</p>
            </div>
          </div>
          <button className="menu-btn">☰</button>
        </div>

        <div className="main-tabs">
          <button className={mainTab === 'Food' ? 'main-tab active' : 'main-tab'} onClick={() => setMainTab('Food')}><span>🍔</span><b>Food</b></button>
          <button className={mainTab === 'Dineout' ? 'main-tab active' : 'main-tab'} onClick={() => setMainTab('Dineout')}><span>🍽️</span><b>Dineout</b></button>
          <button className={mainTab === 'Scenes' ? 'main-tab active' : 'main-tab'} onClick={() => setMainTab('Scenes')}><span>🪩</span><b>Scenes</b></button>
        </div>

        <div className="search-row">
          <div className="search-box">
            <span>🔍</span>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Try 'Biryani'" />
            <span className="mic">🎙️</span>
          </div>
          <button className="veg-toggle" onClick={() => setVegOnly(!vegOnly)}>
            <b>VEG</b>
            <span className={vegOnly ? 'toggle-on' : 'toggle-off'}><i></i></span>
          </button>
        </div>

        <div className="small-tabs">
          {tabs.map(t => (
            <button key={t} className={tab === t ? 'small-tab active' : 'small-tab'} onClick={() => setTab(t)}>
              <span>{t === 'All' ? '⁘' : t === 'Party' ? '🎉' : t === '99 Store' ? '99' : t === 'Offers' ? '🏷️' : t === 'Food on Train' ? '🚆' : '✨'}</span>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* SEASON BANNER */}
      <div className="season-banner">
        <div className="season-top">
          <span>🎄</span>
          <h2>'TIS THE <br /><span>SEASON</span></h2>
          <span>🎅</span>
          <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200" alt="cake" />
        </div>
        <div className="season-offers">
          <div className="season-card"><b>Merriest<br />Deals</b><div className="big-off">80%<br /><small>OFF<br />LIVE NOW •</small></div></div>
          <div className="season-card"><b>Scan Red &<br />Win ₹1000</b><span>🎁</span></div>
          <div className="season-card"><b>Min.<br />₹200 OFF</b><div className="coupon">% %</div></div>
          <div className="season-card"><b>Party Un...<br />₹999</b><img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200" alt="burger" /></div>
          <div className="season-card"><b>Free Delivery<br />Above ₹199</b><span>🚴</span></div>
        </div>
      </div>

      {/* OFFER FILTER */}
      <div className="offer-filter">
        <button className={offerFilter === 'MIN Rs. 100 OFF' ? 'filter-btn active' : 'filter-btn'} onClick={() => setOfferFilter('MIN Rs. 100 OFF')}>MIN Rs. 100 OFF</button>
        <button className={offerFilter === 'FAST DELIVERY' ? 'filter-btn active' : 'filter-btn'} onClick={() => setOfferFilter('FAST DELIVERY')}>FAST DELIVERY</button>
      </div>

      {/* RESTAURANTS - FULL SCREEN GRID */}
      <div className="section-title"><h3>Restaurants Near You ❤️</h3><span>{filtered.length} places</span></div>
      <div className="restaurant-grid-full">
        {filtered.length > 0 ? filtered.map(r => (
          <div className="rest-card" key={r.id}>
            <div className="rest-img-box">
              <img src={r.image} alt={r.name} loading="lazy" />
              <button className="heart-btn" onClick={() => toggleLike(r.id)}>{liked[r.id] ? '❤️' : '♡'}</button>
              <div className="rest-offer"><b>{r.offer}</b><span>{r.sub} &nbsp;| AD</span></div>
            </div>
            <Link to={r.link} className="rest-info">
              <div className="rest-top"><b>{r.name}</b><button onClick={(e) => { e.preventDefault(); setCartCount(cartCount + 1); }}>+ Add</button></div>
              <p>⭐ {r.rating} • {r.time}</p>
              <p className="rest-type">{r.type} {r.veg ? '• 🟢 Veg' : '• 🔴 Non-Veg'}</p>
            </Link>
          </div>
        )) : (
          <p className="no-result">No food found for "{search}" 😔<br />Try Biryani</p>
        )}
      </div>

      {/* FULL MENU */}
      <div className="quick-menu">
        <h3>Explore Full Menu 🍽️</h3>
        <div className="quick-grid">
          <Link to="/veg">🥗 Veg</Link>
          <Link to="/nonveg">🍗 Non-Veg</Link>
          <Link to="/starters">🍢 Starters</Link>
          <Link to="/soup">🍲 Soups</Link>
          <Link to="/desserts">🍰 Desserts</Link>
          <Link to="/drinks">🥤 Drinks</Link>
        </div>
      </div>

      {/* HYGIENE */}
      <div className="hygiene-strip">
        <b>⭐⭐⭐⭐⭐⭐⭐ 7-STAR HOSTEL FOOD</b>
        <p>✅ FSSAI Certified • 💧 RO Water • 🍳 Fresh Oil Daily • 🧹 Cleaned 3x a Day</p>
      </div>

      <div style={{ height: '80px' }}></div>

      {/* BOTTOM NAV */}
      <div className="bottom-nav">
        <Link to="/" className="bottom-item active"><span>🍲</span><b>Food</b></Link>
        <Link to="/veg" className="bottom-item"><span>99</span><b>99 store</b></Link>
        <Link to="/veg" className="bottom-item"><span>♡</span><b>EatRight</b></Link>
        <Link to="/desserts" className="bottom-item gift"><span>🎁</span></Link>
        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </div>

    </div>
  );
}

export default Home;