// src/store/api/authApi.ts

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  LoginCredentials,
  ApiResponse,
  AdminInfoData,
  SelectOrganizationRequest,
  SelectOrganizationResponse,
  SetSaleOrganizeData,
  MenuItem,
  AdminDetailData,
} from '@/types/auth';
import toast from 'react-hot-toast';
import { notify } from '@/utils/notify';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: "/",
  credentials: "include",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

let isRefreshing = false;
let refreshPromise: Promise<any> | null = null;

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {


  let result = await rawBaseQuery(args, api, extraOptions);
  if (result?.error?.status === 403 && !args?._retry) {
      if (typeof args === "string") {
        args = { url: args };
      }
    try {
      args._retry = true;
      if (!isRefreshing) {
        isRefreshing = true;

        refreshPromise = Promise.resolve(
          rawBaseQuery(
            {
              url: "/b2b-user/auth/admin/refresh/token", // 👉 change to your API
              method: "POST",
              body: {
                refreshToken: localStorage.getItem("refreshToken"),
              },
            },
            api,
            extraOptions
          )
        )
      }

      const refreshResult = await refreshPromise;

      isRefreshing = false;
      refreshPromise = null;
      if (refreshResult?.data) {
        if (refreshResult.data.failed) {
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          window.location.href = "/login";
        }
        const newToken = refreshResult.data.data.accessToken;
        localStorage.setItem("accessToken", newToken);
        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        throw new Error("Refresh failed");
      }
    } catch (err) {
      console.log('err', err)
      const message = (err as any)?.data?.message || (err as any)?.error || "Session expired";

      notify.error(message);
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      // window.location.href = "/login";
    }
  }

  return result;
};

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({

    login: builder.mutation<ApiResponse<{ accessToken: string; refreshToken: string; userName: string; countryName: string }>, LoginCredentials>({
      query: (credentials) => ({
        url: '/b2b-user/auth/admin/login',
        method: 'POST',
        body: credentials,
      }),
      async onQueryStarted(_arg, { queryFulfilled }) { //dispatch
        try {
          const { data } = await queryFulfilled;

          const { accessToken, refreshToken, userName, countryName } = data.data;

          localStorage.setItem('accessToken', accessToken);
          localStorage.setItem('refreshToken', refreshToken);
          localStorage.setItem('userName', userName);
          localStorage.setItem('countryName', countryName);

          // optionally dispatch to Redux
          // dispatch(setCredentials({ accessToken, refreshToken }));
          // console.log('data', data.success)
          if (!data.success) {
            toast.error(data.message || "Login failed")
          } else {
            toast.success(data.message)
          }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
          // console.error('Login failed', error);
          toast.error(error.error.data.errorMessage || "Login failed")
        }
      }
    }),

    getAdminInfo: builder.query<ApiResponse<AdminInfoData>, { adminId: string }>({
      query: ({ adminId }) => `/portal-base/mapi/adminInfo?adminId=${adminId}`,
    }),

    selectOrganization: builder.mutation<SelectOrganizationResponse, SelectOrganizationRequest>({
      query: (payload) => ({
        url: '/SelectOrganization',
        method: 'POST',
        body: payload,
      }),
    }),

    setSaleOrganize: builder.query<ApiResponse<SetSaleOrganizeData>, { saleOrganizeId: string; adminId: string }>({
      query: ({ saleOrganizeId, adminId }) => ({ url: '/SetSaleOrganize', params: { saleOrganizeId, adminId } }),
    }),
    getAllMenusByRoles: builder.query<ApiResponse<MenuItem[]>, { showAll?: boolean; saleOrganizeId: string; adminId: string }>({
      query: ({ showAll = false, saleOrganizeId, adminId }) => ({
        url: '/b2b-user/user/menuManage/getAllMenusByRoles', params: { showAll }, headers: {
          'x-session-adminid': adminId,
          'x-session-saleorganizeid': saleOrganizeId,
        },
      }),
    }),
    getAdminDetail: builder.query<ApiResponse<AdminDetailData>, void>({
      query: () => '/user/adminManage/admin/detail',
    }),

    logout: builder.mutation<void, { accessToken: string; refreshToken: string }>({
      query: ({ accessToken, refreshToken }) => ({
        url: '/b2b-user/auth/admin/logout',
        method: 'POST',
        body: {
          accessToken,
          refreshToken,
        },
      }),
    }),
  }),
});

// Auto‑generated hooks
export const {
  useLoginMutation,
  useGetAdminInfoQuery,
  useLazyGetAdminInfoQuery,
  useSelectOrganizationMutation,
  useSetSaleOrganizeQuery,
  useLazySetSaleOrganizeQuery,
  useGetAllMenusByRolesQuery,
  useLazyGetAllMenusByRolesQuery,
  useGetAdminDetailQuery,
  useLazyGetAdminDetailQuery,
  useLogoutMutation,
} = authApi;