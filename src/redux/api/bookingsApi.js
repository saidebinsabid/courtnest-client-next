import { apiSlice } from "./apiSlice";

export const bookingsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Admin
    getAllBookings: builder.query({
      query: () => "/api/bookings-request",
      providesTags: ["Booking"],
    }),
    getConfirmedBookings: builder.query({
      query: () => "/api/bookings/confirmed",
      providesTags: ["Booking"],
    }),
    // Member (scoped to the caller via the session cookie)
    getMemberApproved: builder.query({
      query: () => "/api/bookings/member-approved",
      providesTags: ["Booking"],
    }),
    getMemberConfirmed: builder.query({
      query: () => "/api/bookings/member-confirmed",
      providesTags: ["Booking"],
    }),
    getMemberPayments: builder.query({
      query: () => "/api/bookings/payments",
      providesTags: ["Booking"],
    }),
    getApprovedBookingById: builder.query({
      query: (id) => `/api/bookings/approved/${id}`,
      // Intentionally not tagged "Booking": this single-record query is only
      // used on the payment page and is fetched once on mount. If it shared the
      // "Booking" tag, recordPayment's invalidation would refetch it right after
      // the booking flips approved -> confirmed, producing a harmless 404.
    }),
    // Shared
    getBookings: builder.query({
      query: () => "/api/bookings",
      providesTags: ["Booking"],
    }),
    addBooking: builder.mutation({
      query: (body) => ({ url: "/api/bookings", method: "POST", body }),
      invalidatesTags: ["Booking"],
    }),
    deleteBooking: builder.mutation({
      query: (id) => ({ url: `/api/bookings/${id}`, method: "DELETE" }),
      invalidatesTags: ["Booking"],
    }),
    approveBooking: builder.mutation({
      query: ({ id, email }) => ({
        url: `/api/bookings/approve/${id}`,
        method: "PATCH",
        body: { email },
      }),
      invalidatesTags: ["Booking", "User"],
    }),
    rejectBooking: builder.mutation({
      query: (id) => ({ url: `/api/bookings/reject/${id}`, method: "PATCH" }),
      invalidatesTags: ["Booking"],
    }),
  }),
});

export const {
  useGetAllBookingsQuery,
  useGetConfirmedBookingsQuery,
  useGetMemberApprovedQuery,
  useGetMemberConfirmedQuery,
  useGetMemberPaymentsQuery,
  useGetApprovedBookingByIdQuery,
  useGetBookingsQuery,
  useAddBookingMutation,
  useDeleteBookingMutation,
  useApproveBookingMutation,
  useRejectBookingMutation,
} = bookingsApi;
