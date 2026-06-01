// src/store/api/saleOrgApi.ts
import type { EditSubmitRequest, GetAllParentsResponse, SaleOrganizeEditResponse } from '@/types/types';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';



export const saleOrgApi = createApi({
  reducerPath: 'saleOrgApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/',
    credentials: 'include',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('accessToken');

      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }

      return headers;
    },
  }),
  endpoints: (builder) => ({

    getSaleOrganizeEdit: builder.query<SaleOrganizeEditResponse, void>({
      query: () => '/b2b-user/saleOrganize/edit',
    }),

    getAllParentsSaleOrganize: builder.query<GetAllParentsResponse, void>({
      query: () => '/b2b-user/saleOrganize/getAllParentsSaleOrganize',
    }),

    editSubmit: builder.mutation<{ code: number; message: string; success: boolean }, EditSubmitRequest>({
      query: (body) => ({
        url: '/b2b-user/saleOrganize/editSubmit',
        method: 'POST',
        body:body
      }),
    }),

  }),
});

export const { useGetSaleOrganizeEditQuery, useGetAllParentsSaleOrganizeQuery, useEditSubmitMutation } = saleOrgApi;