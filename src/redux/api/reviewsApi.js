import { apiSlice } from "./apiSlice";

export const reviewsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getHomeReviews: builder.query({
      query: () => "/api/reviews/home",
      providesTags: ["Review"],
    }),
    getMyReviews: builder.query({
      query: () => "/api/reviews/my",
      providesTags: ["Review"],
    }),
    getReviews: builder.query({
      query: (status) =>
        status && status !== "all" ? `/api/reviews?status=${status}` : "/api/reviews",
      providesTags: ["Review"],
    }),
    addReview: builder.mutation({
      query: (body) => ({ url: "/api/reviews", method: "POST", body }),
      invalidatesTags: ["Review"],
    }),
    updateReview: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/api/reviews/${id}`, method: "PATCH", body }),
      invalidatesTags: ["Review"],
    }),
    deleteReview: builder.mutation({
      query: (id) => ({ url: `/api/reviews/${id}`, method: "DELETE" }),
      invalidatesTags: ["Review"],
    }),
  }),
});

export const {
  useGetHomeReviewsQuery,
  useGetMyReviewsQuery,
  useGetReviewsQuery,
  useAddReviewMutation,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} = reviewsApi;
