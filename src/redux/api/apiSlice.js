import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_URL,
  credentials: "include", // send the httpOnly session cookie
});

// Mirror the old useAxiosSecure interceptor: bounce to login/forbidden on auth
// errors. Guarded so it never loops on the auth/forbidden pages themselves.
const baseQueryWithRedirect = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (typeof window !== "undefined" && result.error) {
    const status = result.error.status;
    const path = window.location.pathname;
    if (status === 401 && !path.startsWith("/auth/login")) {
      window.location.assign("/auth/login");
    } else if (status === 403 && path !== "/forbidden") {
      window.location.assign("/forbidden");
    }
  }
  return result;
};

/**
 * The single RTK Query API. Every domain (courts, bookings, reviews, …) injects
 * its endpoints into this slice via `apiSlice.injectEndpoints(...)`, replacing
 * the old React Query + axios hooks. One cache, one place.
 */
export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithRedirect,
  tagTypes: [
    "Court",
    "Booking",
    "Review",
    "Service",
    "Announcement",
    "Coupon",
    "User",
    "Stats",
  ],
  endpoints: () => ({}),
});
