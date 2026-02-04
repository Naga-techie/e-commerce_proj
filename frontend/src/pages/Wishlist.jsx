import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromWishlist } from '../store/slices/wishlistSlice'
import { addItem } from '../store/slices/cartSlice'
import { Link } from 'react-router-dom'

const Wishlist = () => {
  const items = useSelector(s => s.wishlist.items)
  const dispatch = useDispatch()

  return (
    <div className="main-content">
      <h2>Wishlist</h2>
      {items.length === 0 ? (
        <p>No items. <Link to="/products">Browse products</Link></p>
      ) : (
        <div>
          <ul style={{padding:0,listStyle:'none'}}>
            {items.map(it => (
              <li key={it.id} style={{marginBottom:12,background:'#fff',borderRadius:8,padding:'12px 18px',boxShadow:'0 1px 4px rgba(0,0,0,0.04)'}}>
                <span style={{fontWeight:600}}>{it.title}</span> - ₹{it.price.toLocaleString('en-IN')}
                <button className="button" style={{marginLeft:16,background:'#1976d2'}} onClick={() => { dispatch(addItem(it)); dispatch(removeFromWishlist(it.id)) }}>Add to cart</button>
                <button className="button" style={{marginLeft:8,background:'#d32f2f'}} onClick={() => dispatch(removeFromWishlist(it.id))}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default Wishlist
