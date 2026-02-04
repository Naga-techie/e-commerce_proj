import React from 'react';
import SearchBar from './nav/SearchBar';
import Navbar from './Navbar';

const Header = () => {
  return (
    <header className="header">
      <div style={{display:'flex',alignItems:'center',height:64,padding:'0 24px'}}>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6YR5gs50Bznm-PDcJnvi6GdSAMfbTSO4wtw&s" alt="logo" style={{width:48, height:48, borderRadius:8, background:'#fff', marginRight:16}} />
        <div style={{flex:1,marginRight:24}}>
          <SearchBar />
        </div>
      </div>
      <Navbar />
    </header>
  );
}

export default Header;
