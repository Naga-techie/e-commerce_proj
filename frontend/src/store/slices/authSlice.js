import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  user: null,
  token: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn(state, action) {
      state.user = action.payload.user
      state.token = action.payload.token
    },
    signOut(state) {
      state.user = null
      state.token = null
    },
  },
})

export const { signIn, signOut } = authSlice.actions
export default authSlice.reducer
