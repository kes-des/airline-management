import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { bookingApi, paymentApi } from '../services/api';

const initialState = {
  currentBooking: null,
  passengers: [],
  seatClass: 'ECONOMY',
  bookings: [],
  payment: null,
  loading: false,
  error: null,
  step: 1, // 1: Passenger Details, 2: Seat Selection, 3: Payment, 4: Confirmation
};

export const createBooking = createAsyncThunk(
  'booking/create',
  async (bookingData, { rejectWithValue }) => {
    try {
      const response = await bookingApi.create(bookingData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create booking');
    }
  }
);

export const getBookings = createAsyncThunk(
  'booking/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await bookingApi.getAll();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch bookings');
    }
  }
);

export const getBookingById = createAsyncThunk(
  'booking/getById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await bookingApi.getById(id);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch booking');
    }
  }
);

export const cancelBooking = createAsyncThunk(
  'booking/cancel',
  async ({ id, reason }, { rejectWithValue }) => {
    try {
      const response = await bookingApi.cancel(id, { reason });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to cancel booking');
    }
  }
);

export const initiatePayment = createAsyncThunk(
  'booking/initiatePayment',
  async (paymentData, { rejectWithValue }) => {
    try {
      const response = await paymentApi.initiate(paymentData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Payment initiation failed');
    }
  }
);

export const confirmPayment = createAsyncThunk(
  'booking/confirmPayment',
  async (confirmData, { rejectWithValue }) => {
    try {
      const response = await paymentApi.confirm(confirmData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Payment confirmation failed');
    }
  }
);

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setPassengers: (state, action) => {
      state.passengers = action.payload;
    },
    addPassenger: (state, action) => {
      state.passengers.push(action.payload);
    },
    updatePassenger: (state, action) => {
      const { index, data } = action.payload;
      state.passengers[index] = { ...state.passengers[index], ...data };
    },
    removePassenger: (state, action) => {
      state.passengers.splice(action.payload, 1);
    },
    setSeatClass: (state, action) => {
      state.seatClass = action.payload;
    },
    setStep: (state, action) => {
      state.step = action.payload;
    },
    nextStep: (state) => {
      state.step += 1;
    },
    prevStep: (state) => {
      state.step -= 1;
    },
    resetBooking: (state) => {
      state.currentBooking = null;
      state.passengers = [];
      state.seatClass = 'ECONOMY';
      state.payment = null;
      state.step = 1;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Booking
      .addCase(createBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.currentBooking = action.payload;
        state.step = 3; // Move to payment
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get Bookings
      .addCase(getBookings.pending, (state) => {
        state.loading = true;
      })
      .addCase(getBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(getBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get Booking By ID
      .addCase(getBookingById.fulfilled, (state, action) => {
        state.currentBooking = action.payload;
      })
      // Cancel Booking
      .addCase(cancelBooking.fulfilled, (state, action) => {
        state.currentBooking = action.payload;
        const index = state.bookings.findIndex(b => b.id === action.payload.id);
        if (index !== -1) {
          state.bookings[index] = action.payload;
        }
      })
      // Initiate Payment
      .addCase(initiatePayment.pending, (state) => {
        state.loading = true;
      })
      .addCase(initiatePayment.fulfilled, (state, action) => {
        state.loading = false;
        state.payment = action.payload;
      })
      .addCase(initiatePayment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Confirm Payment
      .addCase(confirmPayment.fulfilled, (state, action) => {
        state.payment = action.payload;
        state.step = 4; // Confirmation
      });
  },
});

export const {
  setPassengers,
  addPassenger,
  updatePassenger,
  removePassenger,
  setSeatClass,
  setStep,
  nextStep,
  prevStep,
  resetBooking,
  clearError,
} = bookingSlice.actions;

export default bookingSlice.reducer;
