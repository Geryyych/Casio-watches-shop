import { configureStore, createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], totalQuantity: 0, totalPrice: 0 },
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      state.totalQuantity += 1;
      state.totalPrice += parseFloat(action.payload.price.replace('€', '').replace(',', '.'));
    },
    removeFromCart: (state, action) => {
      const itemId = action.payload;
      const existingItem = state.items.find(item => item.id === itemId);
      if (existingItem) {
        if (existingItem.quantity === 1) {
          state.items = state.items.filter(item => item.id !== itemId);
        } else {
          existingItem.quantity -= 1;
        }
        state.totalQuantity -= 1;
        state.totalPrice -= parseFloat(existingItem.price.replace('€', '').replace(',', '.'));
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

const filtersSlice = createSlice({
  name: 'filters',
  initialState: { search: '', category: 'All' },
  reducers: {
    setSearch: (state, action) => { state.search = action.payload; },
    setCategory: (state, action) => { state.category = action.payload; },
  },
});

const stockSlice = createSlice({
  name: 'stock',
  initialState: { activeStocks: [], usedPromoCodes: [], activePromotions: [] },
  reducers: {
    activateStock: (state, action) => {
      if (!state.activeStocks.includes(action.payload)) {
        state.activeStocks.push(action.payload);
      }
    },
    addPromoCode: (state, action) => {
      state.usedPromoCodes.push({ code: action.payload, date: new Date().toISOString(), used: true });
    },
  }
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export const { setSearch, setCategory } = filtersSlice.actions;
export const { activateStock, addPromoCode } = stockSlice.actions;

export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    filters: filtersSlice.reducer,
    stock: stockSlice.reducer,
  },
  devTools: true,
});

export const selectCartItems = state => state.cart.items;
export const selectCartTotal = state => state.cart.totalPrice;
export const selectCartQuantity = state => state.cart.totalQuantity;