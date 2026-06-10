import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isAuthenticated: false,
    user: null, 
  },
  reducers: {
    // შესვლის ფუნქცია
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload; // გარედან მოწოდებული იუზერის ობიექტი
    },
    // გამოსვლის ფუნქცია
    logoutSuccess: (state) => {
      state.isAuthenticated = false;
      state.user = null; // ვასუფთავებთ მონაცემებს
    }
  }
});

export const { loginSuccess, logoutSuccess } = authSlice.actions;
export default authSlice.reducer;