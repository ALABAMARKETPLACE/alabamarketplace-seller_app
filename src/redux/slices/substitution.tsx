import { createSlice } from '@reduxjs/toolkit';

const Substitution = createSlice({
  name: 'Substitution',
  initialState: {
    data: [],   // Array to store all objects
    ids: [],    // Array to store just the IDs
  },
  reducers: {
    // Add a single object to the data array if _id doesn't already exist
    addSubtitution: (state: any, action: any) => {
      // Check if object with this _id already exists
      if (action.payload._id && !state.ids.includes(action.payload._id)) {
        // Add the full object to data array
        state.data.push(action.payload);
        
        // Store the _id separately
        state.ids.push(action.payload._id);
      }
    },
    
    // Delete an object by _id
    deleteSubtitution: (state: any, action: any) => {
      // Remove from data array
      state.data = state.data.filter((item: any) => item._id !== action.payload);
      
      // Also remove from ids array
      state.ids = state.ids.filter((id: any) => id !== action.payload);
    },
    
    // Clear all data
    clearAllSubtitution: (state: any) => {
      state.data = [];
      state.ids = [];
    },
  },
});

export const { addSubtitution, deleteSubtitution, clearAllSubtitution } = Substitution.actions;
export default Substitution.reducer;