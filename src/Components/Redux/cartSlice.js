import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],  // Changed from 'slides' to more generic 'items'
    totalQuantity: 0,
    totalAmount: 0,
  },
  reducers: {
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);
      
      state.totalQuantity++;
      
      if (!existingItem) {
        state.items.push({
          ...newItem,
          quantity: 1,
          totalPrice: newItem.finalPrice || newItem.price // Use finalPrice if available, else price
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice += newItem.finalPrice || newItem.price;
      }
      
      // Update total amount
      state.totalAmount = state.items.reduce(
        (total, item) => total + (item.finalPrice || item.price) * item.quantity,
        0
      );
    },
    
    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        state.totalQuantity--;
        state.totalAmount -= existingItem.finalPrice || existingItem.price;
        
        if (existingItem.quantity === 1) {
          state.items = state.items.filter(item => item.id !== id);
        } else {
          existingItem.quantity--;
          existingItem.totalPrice -= existingItem.finalPrice || existingItem.price;
        }
      }
    },
    
    deleteFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalAmount -= existingItem.totalPrice;
        state.items = state.items.filter(item => item.id !== id);
      }
    },
    
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
    
    // Optional: Update quantity directly
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const existingItem = state.items.find(item => item.id === id);
      
      if (existingItem && quantity > 0) {
        const diff = quantity - existingItem.quantity;
        state.totalQuantity += diff;
        state.totalAmount += diff * (existingItem.finalPrice || existingItem.price);
        existingItem.quantity = quantity;
        existingItem.totalPrice = quantity * (existingItem.finalPrice || existingItem.price);
      }
    }
  },
});

export const { 
  addToCart, 
  removeFromCart, 
  deleteFromCart, 
  clearCart,
  updateQuantity
} = cartSlice.actions;

export default cartSlice.reducer;