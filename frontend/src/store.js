import { configureStore, createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: JSON.parse(localStorage.getItem("shopease-cart") || "[]"), open: false },
  reducers: {
    addItem(state, action) {
      const item = action.payload;
      const found = state.items.find(x => x._id === item._id);
      if (found) found.quantity += 1;
      else state.items.push({ ...item, quantity: 1 });
      localStorage.setItem("shopease-cart", JSON.stringify(state.items));
    },
    changeQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find(x => x._id === id);
      if (item) item.quantity = Math.max(1, Math.min(99, quantity));
      localStorage.setItem("shopease-cart", JSON.stringify(state.items));
    },
    removeItem(state, action) {
      state.items = state.items.filter(x => x._id !== action.payload);
      localStorage.setItem("shopease-cart", JSON.stringify(state.items));
    },
    toggleCart(state, action) { state.open = action.payload ?? !state.open; }
  }
});
export const { addItem, changeQuantity, removeItem, toggleCart } = cartSlice.actions;
export const store = configureStore({ reducer: { cart: cartSlice.reducer } });
