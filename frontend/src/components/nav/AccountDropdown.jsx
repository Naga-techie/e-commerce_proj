import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';

const AccountDropdown = () => {
  const auth = useSelector(s => s.auth);
  const [open, setOpen] = useState(false);
  if (!auth.user) return null;
  return (
    <div className="account-dropdown" onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)}>
      <span className="account-name">{auth.user.name}</span>
      <span className="account-arrow">▼</span>
      {open && (
        <div className="dropdown-menu">
          <NavLink to="/profile">My Profile</NavLink>
          <NavLink to="/orders">My Orders</NavLink>
          <NavLink to="/seller">Seller Dashboard</NavLink>
          <NavLink to="/track">Order Tracking</NavLink>
        </div>
      )}
    </div>
  );
};

export default AccountDropdown;
