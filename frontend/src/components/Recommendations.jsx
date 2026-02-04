import React from 'react';
import { useSelector } from 'react-redux';

const Recommendations = () => {
  const auth = useSelector(s => s.auth);
  // Dummy personalized logic
  const recs = auth.user ? [
    { name: 'Laptop Bag', reason: 'Based on your recent laptop purchase' },
    { name: 'Running Shoes', reason: 'Trending in your area' }
  ] : [];
  return (
    <div className="recommendations">
      <h3>Picked for You</h3>
      <ul>
        {recs.map(r => (
          
          <li key={r.name}><strong>{r.name}</strong> <span className="small">({r.reason})</span></li>
        ))}
      </ul>
    </div>
  );
};

export default Recommendations;
