import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '@/api/client';

export type Customer = {
  id: number;
  name: string;
  company_name?: string | null;
  phone?: string | null;
  email?: string | null;
  tax_number?: string | null;
  address?: string | null;
  notes?: string | null;
};

interface CustomersState {
  items: Customer[];
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  error?: string | null;
}

const initialState: CustomersState = {
  items: [],
  total: 0,
  page: 1,
  limit: 10,
  loading: false,
  error: null
};

export const fetchCustomersThunk = createAsyncThunk(
  'customers/fetch',
  async ({ page = 1, limit = 10, q = '' }: { page?: number; limit?: number; q?: string }, { rejectWithValue }) => {
    try {
      const res = await api.get('/customers', { params: { page, limit, q } });
      return res.data as { data: Customer[]; meta: { total: number; page: number; limit: number } };
    } catch (e: any) {
      return rejectWithValue(e.response?.data?.message || 'Failed to fetch customers');
    }
  }
);

export const createCustomerThunk = createAsyncThunk(
  'customers/create',
  async (payload: Partial<Customer>, { rejectWithValue }) => {
    try {
      const res = await api.post('/customers', payload);
      return res.data as Customer;
    } catch (e: any) {
      return rejectWithValue(e.response?.data?.message || 'Failed to create');
    }
  }
);

export const updateCustomerThunk = createAsyncThunk(
  'customers/update',
  async ({ id, data }: { id: number; data: Partial<Customer> }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/customers/${id}`, data);
      return res.data as Customer;
    } catch (e: any) {
      return rejectWithValue(e.response?.data?.message || 'Failed to update');
    }
  }
);

export const deleteCustomerThunk = createAsyncThunk(
  'customers/delete',
  async (id: number, { rejectWithValue }) => {
    try {
      await api.delete(`/customers/${id}`);
      return id;
    } catch (e: any) {
      return rejectWithValue(e.response?.data?.message || 'Failed to delete');
    }
  }
);

const customersSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomersThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCustomersThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data;
        state.total = action.payload.meta.total;
        state.page = action.payload.meta.page;
        state.limit = action.payload.meta.limit;
      })
      .addCase(fetchCustomersThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Failed to fetch';
      })
      .addCase(createCustomerThunk.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.total += 1;
      })
      .addCase(updateCustomerThunk.fulfilled, (state, action) => {
        const idx = state.items.findIndex((c) => c.id === action.payload.id);
        if (idx !== -1) state.items[idx] = action.payload;
      })
      .addCase(deleteCustomerThunk.fulfilled, (state, action) => {
        state.items = state.items.filter((c) => c.id !== action.payload);
        state.total = Math.max(state.total - 1, 0);
      });
  }
});

export default customersSlice.reducer;
