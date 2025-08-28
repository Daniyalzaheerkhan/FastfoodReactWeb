import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  branches: [
    {
      id: 1,
      name: 'Downtown Branch',
      location: 'Main Street, Downtown',
      managerId: 'manager1@franchise.com',
      phone: '+1-234-567-8900',
      status: 'active',
    },
    {
      id: 2,
      name: 'Mall Branch',
      location: 'Shopping Mall, Level 2',
      managerId: 'manager2@franchise.com',
      phone: '+1-234-567-8901',
      status: 'active',
    },
  ],
  currentBranch: null,
  loading: false,
  error: null,
};

const branchesSlice = createSlice({
  name: 'branches',
  initialState,
  reducers: {
    setBranches: (state, action) => {
      state.branches = action.payload;
    },
    addBranch: (state, action) => {
      state.branches.push({
        ...action.payload,
        id: Date.now(),
        status: 'active',
      });
    },
    updateBranch: (state, action) => {
      const index = state.branches.findIndex(b => b.id === action.payload.id);
      if (index !== -1) {
        state.branches[index] = action.payload;
      }
    },
    deleteBranch: (state, action) => {
      state.branches = state.branches.filter(b => b.id !== action.payload);
    },
    setCurrentBranch: (state, action) => {
      state.currentBranch = action.payload;
    },
  },
});

export const { 
  setBranches, 
  addBranch, 
  updateBranch, 
  deleteBranch, 
  setCurrentBranch 
} = branchesSlice.actions;
export default branchesSlice.reducer;