import React from 'react';

const Footer = () => (
  <footer className="footer">
    
    <div style={{textAlign:'center',color:'#888',fontSize:14}}>
      <p style={{margin:0}}>&copy; {new Date().getFullYear()} Trend-Mart. All rights reserved.</p>
      <small>Contact: support@trendmart.example | <a href="#" style={{color:'#1976d2'}}>FAQs</a> | <a href="#" style={{color:'#1976d2'}}>Customer Support</a></small>
    </div>
  </footer>
);

export default Footer;
