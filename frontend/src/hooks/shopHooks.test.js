import { renderHook, act } from '@testing-library/react'
import { Provider } from 'react-redux'
import store from '../store/store'
import * as shopApi from '../utils/shopApi'
import { useCategories, useProducts, useCart, useWishlist } from './shopHooks'

jest.mock('../utils/shopApi')

describe('shopHooks', () => {
  it('fetches categories', async () => {
    shopApi.fetchCategories.mockResolvedValue([{ id: 1, name: 'Electronics' }])
    const { result, waitForNextUpdate } = renderHook(() => useCategories(), {
      wrapper: ({ children }) => <Provider store={store}>{children}</Provider>
    })
    await waitForNextUpdate()
    expect(result.current[0].name).toBe('Electronics')
  })

  it('fetches products', async () => {
    shopApi.fetchProducts.mockResolvedValue([{ id: 1, title: 'iPhone' }])
    const { result, waitForNextUpdate } = renderHook(() => useProducts(), {
      wrapper: ({ children }) => <Provider store={store}>{children}</Provider>
    })
    await waitForNextUpdate()
    expect(result.current[0].title).toBe('iPhone')
  })

  // Add more tests for useCart and useWishlist as needed
})
