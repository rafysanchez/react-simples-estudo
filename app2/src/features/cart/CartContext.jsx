/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useReducer, useEffect } from 'react';
import { loadFromStorage, saveToStorage } from '../../utils/storage';

const CartContext = createContext();

const STORAGE_KEY = 'nutri-cart-v1';

const initialState = {
  items: [],
  coupon: null,
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return { ...state, ...action.payload };
    case 'ADD_ITEM': {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        const items = state.items.map((item) =>
          item.id === action.payload.id ? { ...item, qty: item.qty + action.payload.qty } : item,
        );
        return { ...state, items };
      }
      return { ...state, items: [...state.items, action.payload] };
    }
    case 'UPDATE_QTY': {
      const items = state.items
        .map((item) => (item.id === action.payload.id ? { ...item, qty: action.payload.qty } : item))
        .filter((item) => item.qty > 0);
      return { ...state, items };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((item) => item.id !== action.payload.id) };
    case 'CLEAR':
      return { ...state, items: [], coupon: null };
    case 'APPLY_COUPON':
      return { ...state, coupon: action.payload };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    const stored = loadFromStorage(STORAGE_KEY, initialState);
    if (stored) {
      dispatch({ type: 'INIT', payload: stored });
    }
  }, []);

  useEffect(() => {
    saveToStorage(STORAGE_KEY, state);
  }, [state]);

  const value = useMemo(() => {
    const subtotal = state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = state.coupon ? subtotal * state.coupon.value : 0;
    const shipping = subtotal > 200 ? 0 : 19.9;
    const total = subtotal - discount + shipping;

    return {
      items: state.items,
      coupon: state.coupon,
      subtotal,
      discount,
      shipping,
      total,
      addItem: (product, qty = 1) =>
        dispatch({
          type: 'ADD_ITEM',
          payload: {
            id: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            image: product.image,
            qty,
          },
        }),
      updateQty: (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } }),
      removeItem: (id) => dispatch({ type: 'REMOVE_ITEM', payload: { id } }),
      clearCart: () => dispatch({ type: 'CLEAR' }),
      applyCoupon: (code) => {
        if (code === 'SAUDE10') {
          dispatch({ type: 'APPLY_COUPON', payload: { code, value: 0.1 } });
          return { success: true, message: 'Cupom SAUDE10 aplicado (10% off).' };
        }
        return { success: false, message: 'Cupom inválido.' };
      },
    };
  }, [state]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart deve ser usado dentro de CartProvider');
  return context;
}
