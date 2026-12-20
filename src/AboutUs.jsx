import React from 'react';
import './Aboutus.css';

function Aboutus() {
  return (
    <div className="about-container">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-overlay">
          <h1>Welcome to ownly app</h1>
          <h2>Fresh Taste, Happy Moments!</h2>
          <p>
            We believe that great food brings people together.
            Enjoy delicious meals prepared with love and fresh ingredients.
          </p>
          <button>Explore Our Menu</button>
        </div>
      </section>

      {/* About Section */}
      <section className="about-content">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800"
            alt="Fresh food cooking"
          />
        </div>

        <div className="about-text">
          <h2>About Our Restaurant</h2>
          <h3>Cooking with Love, Serving with Happiness</h3>
          <p>
            Fresh Food is a place where taste meets quality.
            We prepare every dish using fresh vegetables,
            quality ingredients and traditional recipes.
          </p>
          <p>
            From spicy Indian dishes to delicious international
            recipes, we bring you a wonderful food experience.
            Our goal is to make every meal special.
          </p>
        </div>
      </section>

      {/* Cooking Section */}
      <section className="cooking-section">
        <h2>Our Cooking Philosophy</h2>
        <p>
          Fresh ingredients, hygienic preparation and
          authentic flavours make every dish special.
        </p>

        <div className="about-cards">
          <div className="about-card">
            <h3>🥗 Fresh Ingredients</h3>
            <p>We focus on fresh ingredients for delicious meals.</p>
          </div>

          <div className="about-card">
            <h3>👨‍🍳 Expert Cooking</h3>
            <p>Every recipe is prepared with care and passion.</p>
          </div>

          <div className="about-card">
            <h3>❤️ Quality & Hygiene</h3>
            <p>We value cleanliness, quality and customer satisfaction.</p>
          </div>
        </div>
      </section>

      {/* Ambiance Section */}
      <section className="ambiance-section">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
          alt="Restaurant ambiance"
        />

        <div>
          <h2>Enjoy Our Beautiful Ambiance</h2>
          <p>
            A comfortable atmosphere, friendly service and
            delicious food make every visit memorable.
            Come with your family and friends and enjoy
            happy moments together.
          </p>
        </div>
      </section>

      {/* Ratings Section */}
      <section className="rating-section">
        <h2>What Makes Us Special?</h2>

        <div className="rating-cards">
          <div>
            <h3>⭐ 4.8/5</h3>
            <p>Food Experience</p>
          </div>

          <div>
            <h3>❤️ 100%</h3>
            <p>Passion for Food</p>
          </div>

          <div>
            <h3>🍽️ 25+</h3>
            <p>Veg & Non-Veg Choices</p>
          </div>

          <div>
            <h3>😊 Happy</h3>
            <p>Customer Experience</p>
          </div>
        </div>
      </section>

      {/* Quotes Section */}
      <section className="quotes-section">
        <h2>A Little Love, A Lot of Taste!</h2>

        <div className="quote-cards">
          <div>
            <h3>"Good Food, Good Mood!"</h3>
            <p>Every bite brings a smile.</p>
          </div>

          <div>
            <h3>"Freshness You Can Taste!"</h3>
            <p>Made with love, served with care.</p>
          </div>

          <div>
            <h3>"Food is Our Love Language!"</h3>
            <p>Sharing happiness one plate at a time.</p>
          </div>
        </div>
      </section>

      {/* Footer Quote */}
      <section className="about-footer">
        <h2>Come Hungry, Leave Happy!</h2>
        <p>ownly app– Where Every Meal Becomes a Memory ❤️</p>
      </section>

    </div>
  );
}

export default Aboutus;