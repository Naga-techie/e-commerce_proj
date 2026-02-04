import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useProducts } from '../hooks/shopHooks';
import Recommendations from '../components/Recommendations';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const auth = useSelector(s => s.auth);
  const products = useProducts();
  const [showNotif, setShowNotif] = useState(false);
  useEffect(() => {
    if (auth.user) {
      setShowNotif(true);
      const timer = setTimeout(() => setShowNotif(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [auth.user]);

  // Dynamic hero banner
  const [heroType, setHeroType] = useState('fashion');
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroType(h => h === 'fashion' ? 'electronics' : 'fashion');
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {showNotif && auth.user && (
        <div className="welcome-notif">
          <span role="img" aria-label="wave" className="notif-emoji">👋</span>
          Hi <span className="notif-name">{auth.user.name}</span>, Welcome to <span className="notif-brand">Trend-mart</span>!
        </div>
      )}
      <section className="promo-banner">
        <h2>Big Savings Week!</h2>
        <p>Up to 60% off on electronics & fashion. Free shipping on all orders.</p>
      </section>
      <div className="main-content">
        <section className="featured-collections">
          <h3>Featured Collections</h3>
          <div className="product-grid">
            {products.slice(0, 8).map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        </section>
        <Recommendations />
        <section className="customer-reviews">
          <h3>Customer Reviews</h3>
          <div className="reviews-list">
            <div className="review-card">
              <div className="review-stars">⭐️⭐️⭐️⭐️⭐️</div>
              <div>"Great products and fast delivery!"</div>
              <div className="review-author">— Priya S.</div>
            </div>
            <div className="review-card">
              <div className="review-stars">⭐️⭐️⭐️⭐️</div>
              <div>"Amazing deals on electronics!"</div>
              <div className="review-author">— Rahul K.</div>
            </div>
            <div className="review-card">
              <div className="review-stars">⭐️⭐️⭐️⭐️⭐️</div>
              <div>"Love the fashion collections!"</div>
              <div className="review-author">— Anjali M.</div>
            </div>
          </div>
        </section>
      </div>
      <footer className="trust-footer">
        <div><span role="img" aria-label="genuine" className="trust-emoji">✅</span> Genuine Products</div>
        <div><span role="img" aria-label="returns" className="trust-emoji">↩️</span> 7-Day Easy Returns</div>
        <div><span role="img" aria-label="secure" className="trust-emoji">🔒</span> Secure Payments</div>
      </footer>
    </div>
  );
}

export default Home;
