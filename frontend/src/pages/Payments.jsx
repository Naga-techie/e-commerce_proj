import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { clear } from '../store/slices/cartSlice'

const Payments = () => {

  const items = useSelector(s => s.cart.items)
  const dispatch = useDispatch()
  const [name, setName] = useState('')
  const [card, setCard] = useState('')
  const [upi, setUpi] = useState('')
  const [method, setMethod] = useState('card')

  const total = items.reduce((s, it) => s + it.price, 0)

  const handlePay = (e) => {
    e.preventDefault()
    let msg = ''
    if (method === 'card') {
      msg = `Paid ₹${total.toLocaleString('en-IN')} by Card. Thank you, ${name}`
    } else {
      msg = `Paid ₹${total.toLocaleString('en-IN')} by UPI (${upi}). Thank you, ${name}`
    }
    alert(msg)
    dispatch(clear())
  }

  return (
    <div className="main-content">
      <h2>Payments</h2>
      <p className="small">Items in cart: {items.length} — Total: ₹{total.toLocaleString('en-IN')}</p>
      <form onSubmit={handlePay} style={{maxWidth:560}}>
        <div>
          <label className="small">Full name</label>
          <input value={name} onChange={e => setName(e.target.value)} required />
        </div>
        <div style={{marginTop:8}}>
          <label className="small">Payment method</label><br />
          <label style={{marginRight:16}}>
            <input type="radio" name="method" value="card" checked={method==='card'} onChange={()=>setMethod('card')} /> Card Payment
          </label>
          <label>
            <input type="radio" name="method" value="upi" checked={method==='upi'} onChange={()=>setMethod('upi')} /> UPI Payment
          </label>
        </div>
        {method === 'card' && (
          <div style={{marginTop:8}}>
            <label className="small">Card number</label>
            <input value={card} onChange={e => setCard(e.target.value)} required={method==='card'} placeholder="1234 5678 9012 3456" />
          </div>
        )}
        {method === 'upi' && (
          <div style={{marginTop:8}}>
            <label className="small">UPI ID</label>
            <input value={upi} onChange={e => setUpi(e.target.value)} required={method==='upi'} placeholder="yourname@upi" />
          </div>
        )}
        <div style={{marginTop:12}}>
          <button className="button">Pay ₹{total.toLocaleString('en-IN')}</button>
        </div>
      </form>
    </div>
  )
}

export default Payments
