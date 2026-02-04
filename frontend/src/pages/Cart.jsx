import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeItem } from '../store/slices/cartSlice'
import { Link } from 'react-router-dom'

const Cart = () => {
  const items = useSelector(s => s.cart.items)
  const dispatch = useDispatch()
  const total = items.reduce((s, it) => s + it.price, 0)

  return (
    <div className="main-content">
      <h2>Cart</h2>
      {items.length === 0 ? (
        <p>No items. <Link to="/products">Browse products</Link></p>
      ) : (
        <div>
          <ul style={{padding:0,listStyle:'none'}}>
            {items.map(it => (
              <li key={it.id} style={{marginBottom:12,background:'#fff',borderRadius:8,padding:'12px 18px',boxShadow:'0 1px 4px rgba(0,0,0,0.04)'}}>
                <span style={{fontWeight:600}}>{it.title}</span> - ₹{it.price.toLocaleString('en-IN')}
                <button className="button" style={{marginLeft:16,background:'#d32f2f'}} onClick={() => dispatch(removeItem(it.id))}>Remove</button>
              </li>
            ))}
          </ul>
          <p className="small">Total: ₹{total.toLocaleString('en-IN')}</p>
          <Link to="/payments" className="button">Proceed to payment</Link>
        </div>
      )}
    </div>
  )
}

export default Cart
