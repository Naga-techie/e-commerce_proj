import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useProducts, useCategories } from '../hooks/shopHooks'
import ProductCard from '../components/ProductCard'
import CategoryList from '../components/CategoryList'

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'priceLow', label: 'Price: Low to High' },
  { value: 'priceHigh', label: 'Price: High to Low' },
  { value: 'title', label: 'Name: A-Z' },
]

function getCategoryFromQuery (search, categories) {
  const params = new URLSearchParams(search)
  const cat = params.get('cat')
  if (!cat) return 'All'
  const catNames = ['All', ...categories.map(c => c.name)]
  if (catNames.includes(cat)) return cat
  return 'All'
}

const Products = () => {
  const location = useLocation()
  const products = useProducts()
  const categoriesData = useCategories()
  const categories = ['All', ...categoriesData.map(c => c.name)]
  
  const [selected, setSelected] = useState('All')
  const [sort, setSort] = useState('default')
  const [page, setPage] = useState(1)
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [brand, setBrand] = useState('')
  const [searchTerm, setSearchTerm] = useState('');
  const pageSize = 8

  // Extract unique brands from products
  const brands = Array.from(new Set(products.map(p => p.brand).filter(Boolean)))

  useEffect(() => {
    setSelected(getCategoryFromQuery(location.search, categoriesData))
    setPage(1)
    // Get search term from query param
    const params = new URLSearchParams(location.search);
    setSearchTerm(params.get('search') || '');
  }, [location.search, categoriesData])

  let filtered = selected === 'All' ? products : products.filter(p => p.category_name === selected)
  if (searchTerm) {
    const q = searchTerm.toLowerCase();
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(q) ||
      (p.brand && p.brand.toLowerCase().includes(q))
    );
  }
  if (minPrice) filtered = filtered.filter(p => p.price >= Number(minPrice))
  if (maxPrice) filtered = filtered.filter(p => p.price <= Number(maxPrice))
  if (brand) filtered = filtered.filter(p => p.brand === brand)

  // Sorting
  if (sort === 'priceLow') filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'priceHigh') filtered = [...filtered].sort((a, b) => b.price - a.price)
  if (sort === 'title') filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title))

  // Pagination
  const totalPages = Math.ceil(filtered.length / pageSize)
  const paged = filtered.slice((page-1)*pageSize, page*pageSize)

  return (
    <div style={{maxWidth:1200,margin:'0 auto',padding:'32px 0'}}>
      <h2 style={{fontWeight:700,marginBottom:24}}>Products</h2>
      <div style={{display:'flex',alignItems:'center',gap:16,marginBottom:24,flexWrap:'wrap'}}>
        <CategoryList categories={categories} selected={selected} onSelect={setSelected} />
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{padding:6,borderRadius:6}}>
          {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
        <input type="number" placeholder="Min ₹" value={minPrice} onChange={e=>setMinPrice(e.target.value)} style={{width:80,padding:6,borderRadius:6}} />
        <input type="number" placeholder="Max ₹" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} style={{width:80,padding:6,borderRadius:6}} />
        {brands.length > 0 && (
          <select value={brand} onChange={e=>setBrand(e.target.value)} style={{padding:6,borderRadius:6}}>
            <option value="">All Brands</option>
            {brands.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        )}
      </div>
      <div className="product-grid" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:24}}>
        {paged.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
      <div style={{display:'flex',justifyContent:'center',gap:8,margin:'32px 0'}}>
        {Array.from({length: totalPages}).map((_,i) => (
          <button key={i} onClick={()=>setPage(i+1)} style={{padding:'6px 14px',borderRadius:6,border:'1px solid #1976d2',background:page===i+1?'#1976d2':'#fff',color:page===i+1?'#fff':'#1976d2',fontWeight:500,cursor:'pointer'}}>{i+1}</button>
        ))}
      </div>
    </div>
  )
}

export default Products
