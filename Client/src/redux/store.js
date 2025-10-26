import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../redux/productsSlice.js';
import cartReducer from "../redux/CartSlice.js"

export const store = configureStore({
    reducer: {
        products: productsReducer,
        cart: cartReducer,
    },
});

export default store