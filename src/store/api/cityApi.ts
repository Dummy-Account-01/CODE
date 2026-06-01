// src/store/api/cityApi.ts
import type { AddCityRequest, AddCityResponse, EditCityRequest, EditCityResponse, GetCityListRequest, GetCityListResponse, GetProvinceCityListResponse } from '@/types/types';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Base URL – use the same pattern as authApi, but with a relative path
// In development, the proxy will forward /portal-base to the real backend.
// In production, set VITE_API_BASE_URL to the full server URL (e.g., http://10.178.228.141:8761)
const baseQuery = fetchBaseQuery({
  // baseUrl: import.meta.env.VITE_API_BASE_URL || '/',
  baseUrl: '/',
  credentials: 'include', // include cookies if needed
  prepareHeaders: (headers) => {
    const token = localStorage.getItem('accessToken');

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  },
});


export const cityApi = createApi({
  reducerPath: 'cityApi',
  baseQuery,
  endpoints: (builder) => ({

    getCityListByPage: builder.query<GetCityListResponse, GetCityListRequest>({
      query: (params) => ({
        url: '/portal-base/cityInfo/getListByPage',
        method: 'POST',
        body: {
          pageNum: params.pageNum,
          current: params.pageNum,      // some APIs expect both
          pageSize: params.pageSize,
          cityName: params.cityName,
          provinceId: params.provinceId,
        },
      }),
    }),

    getRdProvinceCityListByCountryCode: builder.query<GetProvinceCityListResponse, { countryCode: string }>({
      query: (body) => ({
        url: '/portal-base/getRdProvinceCityListByCountryCode',
        method: 'POST',
        body,
      }),
    }),

    addCity: builder.mutation<AddCityResponse, AddCityRequest>({
      query: (body) => ({
        url: '/portal-base/cityInfo/add',
        method: 'POST',
        body,
      }),
    }),

    editCity: builder.mutation<EditCityResponse, EditCityRequest>({
      query: (body) => ({
        url: '/portal-base/cityInfo/edit',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useGetCityListByPageQuery,
  useGetRdProvinceCityListByCountryCodeQuery,
  useAddCityMutation,
  useEditCityMutation
} = cityApi;
