import { apiSlice } from "./apiSlice";

export const paymentsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createPaymentIntent: builder.mutation({
      query: (body) => ({ url: "/api/create-payment-intent", method: "POST", body }),
    }),
    recordPayment: builder.mutation({
      query: (body) => ({ url: "/api/payments", method: "POST", body }),
      invalidatesTags: ["Booking"],
    }),
  }),
});

export const { useCreatePaymentIntentMutation, useRecordPaymentMutation } = paymentsApi;
