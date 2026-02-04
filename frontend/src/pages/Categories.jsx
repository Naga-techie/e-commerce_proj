import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCategories } from '../hooks/shopHooks';

const CategoryPage = () => {
  const navigate = useNavigate();
  const categories = useCategories();
  
  // Default images for categories if they don't have one
  const defaultImages = {
    'Electronics': 'https://www.eiosys.com/wp-content/uploads/2021/11/blog-15-Best-Email-Marketing-tools-in-2021.webp',
    'Clothing': 'https://i.pinimg.com/736x/cb/31/87/cb318789eecdbe77c9375cf78ba0f25e.jpg',
    'Home & Kitchen': 'https://www.instamojo.com/blog/wp-content/uploads/2022/04/benefitsof-ecommerce-website.png'
  };

  return (
    <div className="main-content" style={{maxWidth:1000}}>
      <h2>Shop by Category</h2>
      <div className="category-grid">
        {categories.map(cat => (
          <div key={cat.id} className="category-card" onClick={()=>navigate(`/products?cat=${cat.name}`)}>
            <img src={defaultImages[cat.name] || 'https://via.placeholder.com/150'} alt={cat.name} />
            <div className="category-title">{cat.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
