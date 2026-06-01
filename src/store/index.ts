// src/store/index.ts

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import menuReducer from './slices/menuSlice';
import { authApi } from './api/authApi';
import { cityApi } from './api/cityApi';
import { globalApi } from './api/globalApi';
import { roleApi } from './api/roleApi';  
import { saleOrgApi } from './api/saleOrgApi';
import { appVersionApi } from './api/appVersionApi';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    menu: menuReducer,
    [authApi.reducerPath]: authApi.reducer,
    [cityApi.reducerPath]: cityApi.reducer,
    [globalApi.reducerPath]: globalApi.reducer,
    [roleApi.reducerPath]: roleApi.reducer,
    [saleOrgApi.reducerPath]: saleOrgApi.reducer,
    [appVersionApi.reducerPath]: appVersionApi.reducer,

  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, cityApi.middleware, globalApi.middleware,roleApi.middleware,saleOrgApi.middleware,appVersionApi.middleware,),
});

// Infer types for use throughout the app
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;