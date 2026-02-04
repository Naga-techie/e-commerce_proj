import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, removeItem } from '../store/slices/cartSlice';
import { addToWishlist, removeFromWishlist } from '../store/slices/wishlistSlice';

const ProductCard = ({ p }) => {
  const dispatch = useDispatch();
  const inWishlist = useSelector(s => s.wishlist?.items?.some(i => String(i.id) === String(p.id)));
  const inCart = useSelector(s => s.cart.items?.some(i => String(i.id) === String(p.id)));

  const toggleWishlist = () => {
    if (inWishlist) dispatch(removeFromWishlist(p.id));
    else dispatch(addToWishlist(p));
  };

  const toggleCart = () => {
    if (inCart) dispatch(removeItem(p.id));
    else dispatch(addItem(p));
  };

  return (
    <div className="product-card">
      <Link to={`/products/${p.id}`} style={{width:'100%',textAlign:'center',textDecoration:'none',color:'inherit'}}>
        <img src={p.img} alt={p.title} />
        <h3>{p.title}</h3>
      </Link>
      <div style={{fontWeight:700,fontSize:18,color:'#1976d2',marginBottom:8}}>₹{p.price.toLocaleString('en-IN')}</div>
      <div style={{display:'flex',gap:8,marginBottom:8}}>
        <button className="button" style={{background:inCart?'#d32f2f':'#1976d2'}} onClick={toggleCart}>
          {inCart ? 'Remove from cart' : 'Add to cart'}
        </button>
        <button className="button" style={{background:inWishlist?'#ffb300':'#eee',color:inWishlist?'#fff':'#333'}} onClick={toggleWishlist}>
          {inWishlist ? '♥ Remove' : '♡ Wishlist'}
        </button>
      </div>
      <Link to={`/products/${p.id}`} className="view-link">View Details</Link>
    </div>
  );
};

export default ProductCard;
