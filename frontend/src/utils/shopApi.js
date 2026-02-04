// API hooks for categories, products, cart, wishlist
import { apiRequest } from '../utils/api'

const BASE_URL = 'http://localhost:8000/api'

export async function fetchCategories() {
  return apiRequest({ url: `${BASE_URL}/categories/`, method: 'GET' })
}

export async function fetchProducts() {
  return apiRequest({ url: `${BASE_URL}/products/`, method: 'GET' })
}

export async function addCartItem(productId, quantity, token) {
  return apiRequest({ url: `${BASE_URL}/cart/`, method: 'POST', data: { product_id: productId, quantity }, token })
}

export async function fetchCart(token) {
  return apiRequest({ url: `${BASE_URL}/cart/`, method: 'GET', token })
}

export async function removeCartItem(itemId, token) {
  return apiRequest({ url: `${BASE_URL}/cart/${itemId}/`, method: 'DELETE', token })
}

export async function addWishlistItem(productId, token) {
  return apiRequest({ url: `${BASE_URL}/wishlist/`, method: 'POST', data: { product_id: productId }, token })
}

export async function fetchWishlist(token) {
  return apiRequest({ url: `${BASE_URL}/wishlist/`, method: 'GET', token })
}

export async function removeWishlistItem(itemId, token) {
  return apiRequest({ url: `${BASE_URL}/wishlist/${itemId}/`, method: 'DELETE', token })
}
