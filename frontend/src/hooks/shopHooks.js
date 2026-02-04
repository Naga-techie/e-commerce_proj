import { useEffect, useState } from 'react'
import { fetchCategories, fetchProducts, fetchCart, addCartItem, removeCartItem, fetchWishlist, addWishlistItem, removeWishlistItem } from '../utils/shopApi'
import { useSelector } from 'react-redux'

// Example: Fetch and display categories
export function useCategories() {
  const [categories, setCategories] = useState([])
  useEffect(() => {
    fetchCategories().then(setCategories)
  }, [])
  return categories
}

// Example: Fetch and display products
export function useProducts() {
  const [products, setProducts] = useState([])
  useEffect(() => {
    fetchProducts().then(setProducts)
  }, [])
  return products
}

// Example: Cart hooks (requires JWT)
export function useCart() {
  const token = useSelector(s => s.auth.token)
  const [cart, setCart] = useState([])
  useEffect(() => {
    if (token) fetchCart(token).then(setCart)
  }, [token])
  const add = (productId, quantity=1) => addCartItem(productId, quantity, token).then(() => fetchCart(token).then(setCart))
  const remove = (itemId) => removeCartItem(itemId, token).then(() => fetchCart(token).then(setCart))
  return { cart, add, remove }
}

// Example: Wishlist hooks (requires JWT)
export function useWishlist() {
  const token = useSelector(s => s.auth.token)
  const [wishlist, setWishlist] = useState([])
  useEffect(() => {
    if (token) fetchWishlist(token).then(setWishlist)
  }, [token])
  const add = (productId) => addWishlistItem(productId, token).then(() => fetchWishlist(token).then(setWishlist))
  const remove = (itemId) => removeWishlistItem(itemId, token).then(() => fetchWishlist(token).then(setWishlist))
  return { wishlist, add, remove }
}
