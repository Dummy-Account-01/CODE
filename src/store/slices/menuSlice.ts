// src/store/slices/menuSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { MenuItem } from '@/types/auth';

interface MenuState {
  items: MenuItem[];
}

const initialState: MenuState = {
  items: [],
};

export const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    setMenus: (state, action: PayloadAction<MenuItem[]>) => {
      state.items = action.payload;
    },
    clearMenus: (state) => {
      state.items = [];
    },
  },
});

export const { setMenus, clearMenus } = menuSlice.actions;
export default menuSlice.reducer;