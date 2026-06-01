// src/store/api/roleApi.ts
import type { AddOrUpdateRoleRequest, AddOrUpdateRoleResponse, DeleteRoleRequest, DeleteRoleResponse, GetAllRolesResponse, GetRoleMenusResponse, GetUserOrganizeListResponse } from '@/types/types';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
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


export const roleApi = createApi({
  reducerPath: 'roleApi',
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({

    getAllRoles: builder.query<GetAllRolesResponse, void>({
      query: () => ({
        url: '/b2b-user/adminManage/role/listAll',
        method: 'GET',
      }),
    }),

    getUserOrganizeList: builder.query<GetUserOrganizeListResponse, void>({
      query: () => ({
        url: '/b2b-user/userManage/getUserOrganizeList',
        method: 'GET',
      }),
    }),

    addOrUpdateRole: builder.mutation<AddOrUpdateRoleResponse, AddOrUpdateRoleRequest>({
      query: (body) => ({
        url: '/b2b-user/adminManage/role/addOrUpdate',
        method: 'POST',
        body
      }),
    }),

    deleteRole: builder.mutation<DeleteRoleResponse, DeleteRoleRequest>({
      query: (body) => ({
        url: '/b2b-user/adminManage/role/delete',
        method: 'POST',
        body
      }),
    }),

    getRoleMenus: builder.query<GetRoleMenusResponse, number>({
      query: (roleId) => `/b2b-user/menuManage/roleMenus?roleId=${roleId}`,
    }),
  }),
});

export const {
  useGetAllRolesQuery,
  useGetUserOrganizeListQuery,
  useAddOrUpdateRoleMutation,
  useDeleteRoleMutation,
  useGetRoleMenusQuery
} = roleApi;
