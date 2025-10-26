import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("products", async () => {
  const resp = await fetch("http://localhost:3000/products");
  const jsonResp = await resp.json();
  // console.log("+++++", jsonResp);
  return jsonResp;
});

const initialState = {
  items: [],
  status: undefined,
  error: null
};

const productsSlice = createSlice({
  name: "productsSlice",
  initialState,
  extraReducers: builder => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      (state.status = "success"), (state.items = action.payload);
    });
  }
});

export default productsSlice.reducer;
