import { apiSlice } from "./apiSlice";

export const usersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: (role) =>
        role && role !== "all" ? `/api/users?role=${role}` : "/api/users",
      providesTags: ["User"],
    }),
    getUser: builder.query({
      query: (emailOrId) => `/api/users/${encodeURIComponent(emailOrId)}`,
      providesTags: ["User"],
    }),
    updateProfile: builder.mutation({
      query: (body) => ({ url: "/api/users/profile", method: "PATCH", body }),
      invalidatesTags: ["User", "Stats"],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({ url: `/api/users/${id}`, method: "DELETE" }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useUpdateProfileMutation,
  useDeleteUserMutation,
} = usersApi;
