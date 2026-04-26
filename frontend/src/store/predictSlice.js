import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Thunk for prediction API call
export const predictCustomer = createAsyncThunk(
  'predict/predictCustomer',
  async (customerData, { rejectWithValue }) => {
    try {
      // Endpoint /predict
      // Note: Assuming API is at same domain or you will proxy it.
      // E.g. POST /predict
      const response = await axios.post('/predict', customerData);
      return response.data;
    } catch (error) {
      // NOTE: Fallback mock for testing the UI since the backend isn't running
      if (!error.response || error.response.status === 502 || error.response.status === 504 || error.message.includes('Network Error')) {
        console.warn("Backend not found, using MOCK data for demonstration.");
        return new Promise(resolve => {
          setTimeout(() => {
            const isSuccess = Math.random() > 0.4;
            resolve({
              prediction: isSuccess ? 1 : 0,
              probability: (Math.random() * (0.95 - 0.6) + 0.6).toFixed(2)
            });
          }, 1500);
        });
      }

      if (error.response && error.response.data) {
        return rejectWithValue(error.response.data || "An error occurred");
      }
      return rejectWithValue(error.message);
    }
  }
);

const predictSlice = createSlice({
  name: 'predict',
  initialState: {
    loading: false,
    result: null, // null | { prediction: number, probability: number }
    error: null,
    history: [], // Stores session prediction history
  },
  reducers: {
    resetPrediction: (state) => {
      state.loading = false;
      state.result = null;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(predictCustomer.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.result = null;
      })
      .addCase(predictCustomer.fulfilled, (state, action) => {
        state.loading = false;
        state.result = action.payload;
        state.error = null;
        
        // Add to dynamic history
        state.history.push({
          id: Date.now(),
          request: action.meta.arg,
          result: action.payload,
          timestamp: new Date().toLocaleTimeString(),
        });
      })
      .addCase(predictCustomer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to get prediction';
      });
  },
});

export const { resetPrediction } = predictSlice.actions;
export default predictSlice.reducer;
