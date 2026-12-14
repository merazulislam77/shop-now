import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// Redux State Type
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

store.subscribe(() => {
  const state = store.getState();

  // Cart Save
  localStorage.setItem(
    "cart",
    JSON.stringify(state.cart.items)
  );

  // Products Save
  localStorage.setItem(
    "products",
    JSON.stringify(state.cart.products)
  );
});