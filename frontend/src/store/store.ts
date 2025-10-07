import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/authSlice';
import customersReducer from '@/features/customers/customersSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    customers: customersReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
