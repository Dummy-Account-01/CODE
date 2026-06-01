import { notify } from '@/utils/notify';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { toast } from 'react-toastify';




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

const baseQueryWithReauth = async (args, api, extraOptions) => {


  let result = await rawBaseQuery(args, api, extraOptions);
     if (typeof args === "string") {
        args = { url: args };
      }
  if (result?.error?.status === 403 && !args?._retry) {
    try {
      args._retry = true;
      if (!isRefreshing) {
        isRefreshing = true;

        refreshPromise = rawBaseQuery(
          {
            url: "/b2b-user/auth/admin/refresh/token", // 👉 change to your API
            method: "POST",
            body: {
              refreshToken: localStorage.getItem("refreshToken"),
            },
          },
          api,
          extraOptions
        );
      }

      const refreshResult = await refreshPromise;

      isRefreshing = false;
      refreshPromise = null;
      if (refreshResult?.data) {
        if(refreshResult.data.failed){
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
      const message = (err as any)?.data?.message || (err as any)?.error || "Session expired";
      console.log('message', message)
      notify.error(message);
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      window.location.href = "/login";
    }
  }

  return  result;
};


// baseQuery: fetchBaseQuery({
//     baseUrl: '/',
//     credentials: 'include', // Important for cookies
//     prepareHeaders: (headers) => {
//       const token = localStorage.getItem('accessToken');

//       if (token) {
//         headers.set('Authorization', `Bearer ${token}`);
//       }

//       return headers;
//     },
//   }),


export const globalApi = createApi({
  reducerPath: 'globalApi',
  baseQuery:baseQueryWithReauth,
  endpoints: (builder) => ({
    getData: builder.query({
      query: ({ service, url, params, headers, credentials }) => ({ url: `/${service}${url}`, method: 'GET', params, headers, body: credentials }),
      async onQueryStarted({ showToast, msg }, { queryFulfilled }) {
        try {
          await queryFulfilled;
          if (showToast) toast.success(msg || "Loaded!");
        } catch {
          if (showToast) toast.error("Fetch failed");
        }
      }
    }),
    sendData: builder.mutation({
      query: ({ service, url, method = 'POST', body = {}, headers }) => ({ url: `/${service}${url}`, method, body, headers }),
      async onQueryStarted({ showToast, msg }, { queryFulfilled }) {
        try {
          await queryFulfilled;
          if (showToast) toast.success(msg || "Success!");
        } catch {
          if (showToast) toast.error("Action failed");
        }
      }
    }),
  }),
});



export const { useGetDataQuery, useSendDataMutation, useLazyGetDataQuery } = globalApi;