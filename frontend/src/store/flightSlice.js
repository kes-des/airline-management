import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { flightApi } from '../services/api';

const initialState = {
  searchResults: null,
  selectedFlight: null,
  selectedReturnFlight: null,
  searchParams: null,
  loading: false,
  error: null,
};

export const searchFlights = createAsyncThunk(
  'flights/search',
  async (searchParams, { rejectWithValue }) => {
    try {
      const response = await flightApi.search(searchParams);
      return { results: response.data, params: searchParams };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Search failed');
    }
  }
);

export const getFlightDetails = createAsyncThunk(
  'flights/getDetails',
  async (flightId, { rejectWithValue }) => {
    try {
      const response = await flightApi.getById(flightId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch flight details');
    }
  }
);

const flightSlice = createSlice({
  name: 'flights',
  initialState,
  reducers: {
    selectFlight: (state, action) => {
      state.selectedFlight = action.payload;
    },
    selectReturnFlight: (state, action) => {
      state.selectedReturnFlight = action.payload;
    },
    clearSelection: (state) => {
      state.selectedFlight = null;
      state.selectedReturnFlight = null;
    },
    clearSearch: (state) => {
      state.searchResults = null;
      state.searchParams = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Search Flights
      .addCase(searchFlights.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchFlights.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload.results;
        state.searchParams = action.payload.params;
      })
      .addCase(searchFlights.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get Flight Details
      .addCase(getFlightDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(getFlightDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedFlight = action.payload;
      })
      .addCase(getFlightDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { selectFlight, selectReturnFlight, clearSelection, clearSearch } = flightSlice.actions;
export default flightSlice.reducer;
