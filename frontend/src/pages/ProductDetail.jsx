import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useProducts } from '../hooks/shopHooks';
import { addItem, removeItem } from '../store/slices/cartSlice';
import { addToWishlist, removeFromWishlist } from '../store/slices/wishlistSlice';

const ProductDetail = () => {
  const { id } = useParams();
  const products = useProducts();
  const p = products.find(x => String(x.id) === String(id));
  const dispatch = useDispatch();
  
  const inWishlist = useSelector(s => s.wishlist?.items?.some(i => String(i.id) === String(id)));
  const inCart = useSelector(s => s.cart.items?.some(i => String(i.id) === String(id)));

  const toggleWishlist = () => {
    if (!p) return;
    if (inWishlist) dispatch(removeFromWishlist(p.id));
    else dispatch(addToWishlist(p));
  };
  const toggleCart = () => {
    if (!p) return;
    if (inCart) dispatch(removeItem(p.id));
    else dispatch(addItem(p));
  };
  if (!p) return <div className="main-content">Product not found</div>;

  return (
    <div className="main-content" style={{maxWidth:900}}>
      <div className="product-detail-layout">
        <div className="product-detail-card">
          <img src={p.img} alt={p.title} />
          <div className="product-detail-title">{p.title}</div>
          <div className="product-detail-price">₹{p.price.toLocaleString('en-IN')}</div>
          <div className="product-detail-category">Category: {p.category_name}</div>
          <div className="product-detail-actions">
            <button className="button" style={{background:inCart?'#d32f2f':'#1976d2'}} onClick={toggleCart}>
              {inCart ? 'Remove from cart' : 'Add to cart'}
            </button>
            <button className="button" style={{background:inWishlist?'#ffb300':'#eee',color:inWishlist?'#fff':'#333'}} onClick={toggleWishlist}>
              {inWishlist ? '♥ Remove' : '♡ Wishlist'}
            </button>
          </div>
        </div>
        <div className="product-detail-info">
          <h2>{p.title}</h2>
          <p> {p.description}</p>
          {p.brand && <div className="product-detail-brand">Brand: {p.brand}</div>}
          <div className="product-detail-section">
            <strong>Product Details:</strong>
            <ul>
              <li>Warranty: 1 Year</li>
              <li>Delivery: Free</li>
              <li>Easy Returns: 7 Days</li>
            </ul>
          </div>
          <div className="product-detail-section">
            <strong>Customer Reviews:</strong>
            <ul>
              <li>⭐️⭐️⭐️⭐️⭐️ "Great product!"</li>
              <li>⭐️⭐️⭐️⭐️ "Value for money."</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
