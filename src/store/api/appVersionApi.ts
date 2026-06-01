// src/store/api/appVersionApi.ts
import type { AddAppVersionRequest, AddAppVersionResponse, AppVersionDetailResponse, DeleteAppVersionRequest, DeleteAppVersionResponse, GetAppVersionListRequest, GetAppVersionListResponse, UpdateAppVersionRequest, UpdateAppVersionResponse } from '@/types/types';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';


export const appVersionApi = createApi({
  reducerPath: 'appVersionApi',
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
  tagTypes: ['AppVersionDetail'],
  endpoints: (builder) => ({

    getAppVersionList: builder.query<GetAppVersionListResponse, GetAppVersionListRequest>({
      query: (body) => ({
        url: '/portal-base/appVersion/manage/getAppVersionList',
        method: 'POST',
        body,
      }),
    }),

    addAppVersion: builder.mutation<AddAppVersionResponse, AddAppVersionRequest>({
      query: (body) => ({
        url: '/portal-base/appVersion/manage/addAppVersion',
        method: 'POST',
        body,
      }),
    }),

    getAppVersionDetail: builder.query<AppVersionDetailResponse, number>({
      query: (versionId) => `/portal-base/appVersion/manage/appVersionDetail?versionId=${versionId}`,
      providesTags: (_result, _error, versionId) => [{ type: 'AppVersionDetail', id: versionId }],
    }),

    updateAppVersion: builder.mutation<UpdateAppVersionResponse, UpdateAppVersionRequest>({
      query: (body) => ({
        url: '/portal-base/appVersion/manage/updateAppVersion',
        method: 'POST',
        body,
      }),
      invalidatesTags: (_result, _error, arg) => [{ type: 'AppVersionDetail', id: arg.versionId }],
    }),

    deleteAppVersion: builder.mutation<DeleteAppVersionResponse, DeleteAppVersionRequest>({
      query: ({ versionId }) => ({
        url: `/portal-base/appVersion/manage/deleteAppVersion?versionId=${versionId}`,
        method: 'POST',
      }),
    }),

  }),
});

export const {
  useGetAppVersionListQuery,
  useAddAppVersionMutation,
  useGetAppVersionDetailQuery,
  useUpdateAppVersionMutation,
  useDeleteAppVersionMutation
} = appVersionApi;
