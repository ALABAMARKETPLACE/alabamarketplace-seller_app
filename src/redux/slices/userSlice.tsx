import {createSlice} from '@reduxjs/toolkit';
const AuthSlice = createSlice({
  name: 'Auth',
  initialState: {
    user: {},
    auth: false,
    intro: true,
  },
  reducers: {
    login: (state: any, action) => {
      state.user = action.payload;
      state.auth = true;
    },
    logout: (state, action) => {
      state.user = {};
      state.auth = false;
    },
    update: (state: any, action) => {
      state.user.data = action.payload;
    },
    enterd: (state: any) => {
      state.intro = false;
    },
  },
});

export const {login, logout, update, enterd} = AuthSlice.actions;
export default AuthSlice.reducer;
