import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { signOut } from '../store/slices/authSlice'

const Navbar = () => {
  const auth = useSelector(state => state.auth)
  const cart = useSelector(state => state.cart)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)

  const handleSignOut = () => {
    dispatch(signOut())
    navigate('/')
    setShowMenu(false)
  }

  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-brand">Trend-Mart</NavLink>
      <NavLink to="/categories" className="nav-link">Categories</NavLink>
      <div style={{flex:1}}></div>
      <NavLink to="/wishlist" className="nav-link">Wishlist</NavLink>
      <NavLink to="/cart" className="nav-link" style={{position:'relative'}}>
        Cart
        {cart.items.length > 0 && <span style={{position:'absolute',top:-8,right:-12,background:'#1976d2',color:'#fff',borderRadius:'50%',padding:'2px 7px',fontSize:12}}>{cart.items.length}</span>}
      </NavLink>
      {auth.user ? (
        <div className="nav-profile" style={{position:'relative'}}>
          <button className="nav-link" style={{background:'none',border:'none',color:'#1976d2',fontWeight:600,cursor:'pointer'}} onClick={()=>setShowMenu(!showMenu)}>
            {auth.user.name}
          </button>
          {showMenu && (
            <div style={{position:'absolute',top:36,right:0,background:'#fff',boxShadow:'0 2px 8px rgba(0,0,0,0.12)',borderRadius:8,minWidth:140,zIndex:10}}>
              <NavLink to="/profile" className="nav-link" style={{display:'block',padding:'8px 16px',color:'#1976d2'}} onClick={()=>setShowMenu(false)}>Profile</NavLink>
              <button className="nav-link" style={{display:'block',width:'100%',padding:'8px 16px',background:'none',border:'none',color:'#d32f2f',textAlign:'left',cursor:'pointer'}} onClick={handleSignOut}>Logout</button>
            </div>
          )}
        </div>
      ) : (
        <>
          <NavLink to="/signin" className="nav-link">Login</NavLink>
          <NavLink to="/signup" className="nav-link">Sign up</NavLink>
        </>
      )}
    </nav>
  )
}

export default Navbar
