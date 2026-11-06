import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  books: [],
  orderNumber: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { id, version = "electronic" } = action.payload;

      const book = state.books.find((book) => book.id === id);

      if (!book) {
        state.books.push({
          id: id,
          quantity: 1,
          version,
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
    changeVersion: (state, action) => {
      const { id, version } = action.payload;
      const book = state.books.find((book) => book.id === id);

      if (book) {
        book.version = version;

        if (version === "electronic") {
          book.quantity = 1;
        }
      }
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
  changeVersion,
} = cartSlice.actions;
export default cartSlice.reducer;
