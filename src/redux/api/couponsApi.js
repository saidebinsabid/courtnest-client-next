import { apiSlice } from "./apiSlice";

export const couponsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getActiveCoupons: builder.query({
      query: () => "/api/active-coupon",
      providesTags: ["Coupon"],
    }),
    getCoupons: builder.query({
      query: () => "/api/coupons",
      providesTags: ["Coupon"],
    }),
    addCoupon: builder.mutation({
      query: (body) => ({ url: "/api/coupons", method: "POST", body }),
      invalidatesTags: ["Coupon"],
    }),
    updateCoupon: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/api/coupons/${id}`, method: "PATCH", body }),
      invalidatesTags: ["Coupon"],
    }),
    deleteCoupon: builder.mutation({
      query: (id) => ({ url: `/api/coupons/${id}`, method: "DELETE" }),
      invalidatesTags: ["Coupon"],
    }),
    applyCoupon: builder.mutation({
      query: (body) => ({ url: "/api/apply-coupon", method: "POST", body }),
    }),
  }),
});

export const {
  useGetActiveCouponsQuery,
  useGetCouponsQuery,
  useAddCouponMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
  useApplyCouponMutation,
} = couponsApi;
