import { configureStore } from '@reduxjs/toolkit';
import predictReducer from './predictSlice';

export const store = configureStore({
  reducer: {
    predict: predictReducer,
  },
});
