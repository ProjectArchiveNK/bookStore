import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  books: [],
  orderNumber: null,
  buyNowBook: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const book = state.books.find((book) => book.id === action.payload);

      if (book) {
        book.quantity += 1;
      } else {
        state.books.push({
          id: action.payload,
          quantity: 1,
        });
      }
    },
    increaseQuantity: (state, action) => {
      const book = state.books.find((book) => book.id === action.payload);

      if (book) {
        book.quantity += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const book = state.books.find((book) => book.id === action.payload);

      if (book && book.quantity > 1) {
        book.quantity -= 1;
      }
    },
    removeFromCart: (state, action) => {
      state.books = state.books.filter((book) => book.id !== action.payload);
    },
    clearCart: (state) => {
      state.books = [];
    },
    setOrderNumber: (state, action) => {
      state.orderNumber = action.payload;
    },
    setBuyNowBook: (state, action) => {
      state.buyNowBook = {
        id: action.payload,
        quantity: 1,
      };
    },
    increaseBuyNowQuantity: (state) => {
      if (state.buyNowBook) state.buyNowBook.quantity += 1;
    },
    decreaseBuyNowQuantity: (state) => {
      if (state.buyNowBook && state.buyNowBook.quantity > 1) {
        state.buyNowBook.quantity -= 1;
      }
    },
    clearBuyNowBook: (state) => {
      state.buyNowBook = null;
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  setOrderNumber,
  clearCart,
  setBuyNowBook,
  increaseBuyNowQuantity,
  decreaseBuyNowQuantity,
  clearBuyNowBook,
} = cartSlice.actions;
export default cartSlice.reducer;
