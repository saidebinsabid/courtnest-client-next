import { apiSlice } from "./apiSlice";

export const courtsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAvailableCourts: builder.query({
      query: () => "/api/courts/details",
      providesTags: ["Court"],
    }),
    getCourts: builder.query({
      query: (category) =>
        `/api/courts${category && category !== "all" ? `?category=${category}` : ""}`,
      providesTags: ["Court"],
    }),
    addCourt: builder.mutation({
      query: (body) => ({ url: "/api/courts", method: "POST", body }),
      invalidatesTags: ["Court"],
    }),
    updateCourt: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/api/courts/${id}`, method: "PATCH", body }),
      invalidatesTags: ["Court"],
    }),
    deleteCourt: builder.mutation({
      query: (id) => ({ url: `/api/courts/${id}`, method: "DELETE" }),
      invalidatesTags: ["Court"],
    }),
  }),
});

export const {
  useGetAvailableCourtsQuery,
  useGetCourtsQuery,
  useAddCourtMutation,
  useUpdateCourtMutation,
  useDeleteCourtMutation,
} = courtsApi;
