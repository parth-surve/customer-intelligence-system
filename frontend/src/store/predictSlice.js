import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Smart offline calculation function when backend is offline/404
const calculateOfflinePrediction = (data) => {
  const { Frequency = 0, Monetary = 0, High_Value = 0, Freq_level = 0 } = data;
  
  // Calculate intelligence score normalized between 0.15 and 0.98
  let score = 0.25;
  score += Math.min(0.35, (Frequency / 20) * 0.35);
  score += Math.min(0.25, (Monetary / 2000) * 0.25);
  score += High_Value === 1 ? 0.15 : 0.0;
  score += (Freq_level / 2) * 0.15;
  
  const probability = Math.min(0.98, Math.max(0.12, Number(score.toFixed(2))));
  const prediction = probability >= 0.5 ? 1 : 0;
  
  return {
    prediction,
    probability,
    isOfflineDemo: true,
    message: "Processed via Client-Side Intelligence Engine (Backend Offline)"
  };
};

// Thunk for prediction API call
export const predictCustomer = createAsyncThunk(
  'predict/predictCustomer',
  async (customerData, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/predict`, customerData, {
        headers: { 'Content-Type': 'application/json' },
        timeout: 5000
      });
      return {
        ...response.data,
        isOfflineDemo: false
      };
    } catch (error) {
      console.warn("Backend API unreachable (404/Network Error). Using Smart Client Engine:", error.message);
      
      // Artificial delay for smooth UX loading animation
      await new Promise(resolve => setTimeout(resolve, 650));
      
      return calculateOfflinePrediction(customerData);
    }
  }
);

const predictSlice = createSlice({
  name: 'predict',
  initialState: {
    loading: false,
    result: null, // null | { prediction: number, probability: number, isOfflineDemo: boolean }
    error: null,
    history: [], // Stores session prediction history
    apiStatus: 'checking', // 'connected' | 'offline' | 'checking'
  },
  reducers: {
    resetPrediction: (state) => {
      state.loading = false;
      state.result = null;
      state.error = null;
    },
    clearHistory: (state) => {
      state.history = [];
    },
    removeHistoryItem: (state, action) => {
      state.history = state.history.filter(item => item.id !== action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(predictCustomer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(predictCustomer.fulfilled, (state, action) => {
        state.loading = false;
        state.result = action.payload;
        state.error = null;
        state.apiStatus = action.payload.isOfflineDemo ? 'offline' : 'connected';
        
        // Add to dynamic session history
        state.history.unshift({
          id: Date.now(),
          request: action.meta.arg,
          result: action.payload,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        });
      })
      .addCase(predictCustomer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to generate prediction';
      });
  },
});

export const { resetPrediction, clearHistory, removeHistoryItem } = predictSlice.actions;
export default predictSlice.reducer;
