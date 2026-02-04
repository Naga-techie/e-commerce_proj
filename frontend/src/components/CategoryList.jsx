import React from 'react'

const CategoryList = ({ categories, selected, onSelect }) => {
  return (
    <div className="category-list">
      {categories.map(cat => (
        <div
          key={cat}
          className={`category-item${selected === cat ? ' selected' : ''}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </div>
      ))}
    </div>
  )
}

export default CategoryList
