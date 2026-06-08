import { apiSlice } from "./apiSlice";

export const statsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAdminStats: builder.query({
      query: (email) => `/api/admin-stats?email=${encodeURIComponent(email || "")}`,
      providesTags: ["Stats"],
    }),
  }),
});

export const { useGetAdminStatsQuery } = statsApi;
