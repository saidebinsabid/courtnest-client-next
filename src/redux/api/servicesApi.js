import { apiSlice } from "./apiSlice";

export const servicesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getHomeServices: builder.query({
      query: () => "/api/services/home",
      providesTags: ["Service"],
    }),
    getServices: builder.query({
      query: () => "/api/services",
      providesTags: ["Service"],
    }),
    getService: builder.query({
      query: (id) => `/api/services/${id}`,
      providesTags: ["Service"],
    }),
    addService: builder.mutation({
      query: (body) => ({ url: "/api/services", method: "POST", body }),
      invalidatesTags: ["Service"],
    }),
    updateService: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/api/services/${id}`, method: "PATCH", body }),
      invalidatesTags: ["Service"],
    }),
    deleteService: builder.mutation({
      query: (id) => ({ url: `/api/services/${id}`, method: "DELETE" }),
      invalidatesTags: ["Service"],
    }),
  }),
});

export const {
  useGetHomeServicesQuery,
  useGetServicesQuery,
  useGetServiceQuery,
  useAddServiceMutation,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
} = servicesApi;
