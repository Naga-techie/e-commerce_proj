import products from '../data/products'
import axios from 'axios'

// This script can be run with node to import products and categories to the backend
// Usage: node importProducts.js

const API = 'http://localhost:8000/api/'

async function importData() {
  // Get unique categories
  const categories = [...new Set(products.map(p => p.category.trim()))]
  // Create categories
  for (const name of categories) {
    await axios({
      url: API + 'categories/',
      method: 'POST',
      data: { name }
    })
  }
  // Fetch categories with IDs
  const catRes = await axios({
    url: API + 'categories/',
    method: 'GET'
  })
  const catMap = {}
  catRes.data.forEach(c => { catMap[c.name.trim()] = c.id })
  // Create products
  for (const p of products) {
    await axios({
      url: API + 'products/',
      method: 'POST',
      data: {
        title: p.title,
        price: p.price,
        img: p.img,
        category_id: catMap[p.category.trim()] || null,
      }
    })
  }
  console.log('Import complete!')
}

importData().catch(console.error)
