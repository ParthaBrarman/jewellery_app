import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const URL = "http://localhost:3000/cart";

export const fetchCart = createAsyncThunk("cart/fetchCart", async () => {
  const resp = await fetch(URL);
  return await resp.json();
});

export const addToCart = createAsyncThunk("cart/addToCart", async product => {
  const resp = await fetch(URL);
  const cartItems = await resp.json();

  const exist = cartItems.find(item => item.id === product.id);

  if (exist) {
    const updated = { ...exist, quantity: exist.quantity + 1 };
    await fetch(`${URL}/${exist.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    });
    return updated;
  } else {
    const newItem = { ...product, quantity: 1 };
    const resp = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem)
    });
    return await resp.json();
  }
});

export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async id => {
    await fetch(`${URL}/${id}`, { method: "DELETE" });
    return id;
  }
);

export const incrementQuantity = createAsyncThunk(
  "cart/incrementQuantity",
  async id => {
    const resp = await fetch(`${URL}/${id}`);
    const item = await resp.json();

    const updated = { ...item, quantity: item.quantity + 1 };

    await fetch(`${URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    });

    return updated;
  }
);

export const decrementQuantity = createAsyncThunk(
  "cart/decrementQuantity",
  async id => {
    const resp = await fetch(`${URL}/${id}`);
    const item = await resp.json();

    if (item.quantity <= 1) return item;

    const updated = { ...item, quantity: item.quantity - 1 };

    await fetch(`${URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    });

    return updated;
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    status: "idle",
    error: null
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "success";
      })

      .addCase(addToCart.fulfilled, (state, action) => {
        const existIndex = state.items.findIndex(
          i => i.id === action.payload.id
        );
        if (existIndex >= 0) {
          state.items[existIndex] = action.payload;
        } else {
          state.items.push(action.payload);
        }
      })

      .addCase(incrementQuantity.fulfilled, (state, action) => {
        const index = state.items.findIndex(i => i.id === action.payload.id);
        if (index >= 0) state.items[index] = action.payload;
      })
      .addCase(decrementQuantity.fulfilled, (state, action) => {
        const index = state.items.findIndex(i => i.id === action.payload.id);
        if (index >= 0) state.items[index] = action.payload;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export default cartSlice.reducer;
