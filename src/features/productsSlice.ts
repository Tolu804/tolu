import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { Product, products as mockProducts } from '../data/mockProducts';

const filterProducts = (state: ProductsState): Product[] => {
  return state.items.filter(product => {
    const categoryMatch = 
      state.filters.category === 'all' || 
      product.category === state.filters.category;
    
    const priceMatch = 
      product.price >= state.filters.priceRange[0] && 
      product.price <= state.filters.priceRange[1];
    
    const searchMatch = 
      state.filters.searchQuery === '' ||
      product.name.toLowerCase().includes(state.filters.searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(state.filters.searchQuery.toLowerCase());
    
    return categoryMatch && priceMatch && searchMatch;
  });
};

interface ProductsState {
  items: Product[];
  filteredItems: Product[];
  loading: boolean;
  error: string | null;
  filters: {
    category: string;
    priceRange: [number, number];
    searchQuery: string;
  };
}

const initialState: ProductsState = {
  items: mockProducts,
  filteredItems: mockProducts,
  loading: false,
  error: null,
  filters: {
    category: 'all',
    priceRange: [0, 500],
    searchQuery: '',
  },
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    // Simulating API call with mock data
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockProducts;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
      state.filteredItems = action.payload;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.filters.category = action.payload;
      state.filteredItems = filterProducts(state);
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.filters.priceRange = action.payload;
      state.filteredItems = filterProducts(state);
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.searchQuery = action.payload;
      state.filteredItems = filterProducts(state);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch products';
      });
  },
});

export const { 
  setProducts, 
  setCategory, 
  setPriceRange, 
  setSearchQuery 
} = productsSlice.actions;

export default productsSlice.reducer;
