import {combineReducers} from '@reduxjs/toolkit';
import AuthSlice from './userSlice';
import settingsSlice from './settingsSlice';
import Substitution from './substitution'

const Slices = combineReducers({
  Auth: AuthSlice,
  Settings: settingsSlice,
  Substitution:Substitution
});
export default Slices;
