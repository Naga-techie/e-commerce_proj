import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const item = action.payload
      const exists = state.items.find(i => i.id === item.id)
      if (!exists) state.items.push(item)
    },
    removeItem(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload)
    },
    clear(state) {
      state.items = []
    },
  },
})

export const { addItem, removeItem, clear } = cartSlice.actions
export default cartSlice.reducer
