import { createContext, useContext, useReducer, useState } from 'react'

const CartContext = createContext(null)

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.payload.id)
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
          ),
        }
      }
      return { ...state, items: [...state.items, { ...action.payload, qty: 1 }] }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) }
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items
          .map(i => i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i)
          .filter(i => i.qty > 0),
      }
    case 'CLEAR_CART':
      return { ...state, items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })
  const [isOpen, setIsOpen] = useState(false)
  const [wishlist, setWishlist] = useState([])

  const addItem = (product) => {
    dispatch({ type: 'ADD_ITEM', payload: product })
    setIsOpen(true)
  }

  const removeItem = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id })

  const updateQty = (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } })

  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  const toggleWishlist = (id) =>
    setWishlist(prev => prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id])

  const total = state.items.reduce((sum, i) => sum + i.salePrice * i.qty, 0)
  const count = state.items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <CartContext.Provider value={{
      items: state.items,
      total,
      count,
      isOpen,
      setIsOpen,
      wishlist,
      addItem,
      removeItem,
      updateQty,
      clearCart,
      toggleWishlist,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
