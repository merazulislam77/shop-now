import { createSlice } from "@reduxjs/toolkit";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  products: Product[];
}

const savedCart = localStorage.getItem("cart");
const savedProducts = localStorage.getItem("products");

const initialState: CartState = {
  items: savedCart ? JSON.parse(savedCart) : [],
  products: savedProducts
    ? JSON.parse(savedProducts).filter(
        (product: Product) => product.id > 12
      )
    : [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    // Add To Cart
    addToCart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    // Remove From Cart
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // Increase Quantity
    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        item.quantity++;
      }
    },

    // Decrease Quantity
    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity--;
      }
    },

    // Clear Cart
    clearCart: (state) => {
      state.items = [];
    },

    // Add Product
    addProduct: (state, action) => {
      state.products.push(action.payload);
    },

    // Delete Product
    deleteProduct: (state, action) => {
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      );
    },

    // Edit Product
    updateProduct: (state, action) => {
      const index = state.products.findIndex(
        (product) => product.id === action.payload.id
      );

      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  addProduct,
  deleteProduct,
  updateProduct,
} = cartSlice.actions;

export default cartSlice.reducer;