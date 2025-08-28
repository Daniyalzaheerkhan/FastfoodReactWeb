import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [
    {
      id: 1,
      name: 'Spicy Crispy Burger',
      price: 599,
      category: 'Burgers',
      image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Crispy chicken with spicy sauce',
      available: true,
    },
    {
      id: 2,
      name: 'Golden Fries',
      price: 199,
      category: 'Sides',
      image: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Crispy golden french fries',
      available: true,
    },
    {
      id: 3,
      name: 'Chicken Wings',
      price: 449,
      category: 'Chicken',
      image: 'https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Spicy chicken wings',
      available: true,
    },
    {
      id: 4,
      name: 'Cola Drink',
      price: 149,
      category: 'Beverages',
      image: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Refreshing cola drink',
      available: true,
    },
  ],
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    addProduct: (state, action) => {
      state.products.push({
        ...action.payload,
        id: Date.now(),
      });
    },
    updateProduct: (state, action) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter(p => p.id !== action.payload);
    },
    toggleProductAvailability: (state, action) => {
      const product = state.products.find(p => p.id === action.payload);
      if (product) {
        product.available = !product.available;
      }
    },
  },
});

export const { 
  setProducts, 
  addProduct, 
  updateProduct, 
  deleteProduct, 
  toggleProductAvailability 
} = productsSlice.actions;
export default productsSlice.reducer;