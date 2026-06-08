import { apiSlice } from "./apiSlice";

export const announcementsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getHomeAnnouncements: builder.query({
      query: () => "/api/announcements/home",
      providesTags: ["Announcement"],
    }),
    getAnnouncements: builder.query({
      query: () => "/api/announcements",
      providesTags: ["Announcement"],
    }),
    getPublicAnnouncements: builder.query({
      query: (category) =>
        category && category !== "All"
          ? `/api/public-announcements?category=${category}`
          : "/api/public-announcements",
      providesTags: ["Announcement"],
    }),
    getAnnouncementsByCategory: builder.query({
      query: (category) => `/api/upadte-announcements?category=${category}`,
      providesTags: ["Announcement"],
    }),
    addAnnouncement: builder.mutation({
      query: (body) => ({ url: "/api/announcements", method: "POST", body }),
      invalidatesTags: ["Announcement"],
    }),
    updateAnnouncement: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/api/announcements/${id}`, method: "PATCH", body }),
      invalidatesTags: ["Announcement"],
    }),
    deleteAnnouncement: builder.mutation({
      query: (id) => ({ url: `/api/announcements/${id}`, method: "DELETE" }),
      invalidatesTags: ["Announcement"],
    }),
  }),
});

export const {
  useGetHomeAnnouncementsQuery,
  useGetAnnouncementsQuery,
  useGetPublicAnnouncementsQuery,
  useGetAnnouncementsByCategoryQuery,
  useAddAnnouncementMutation,
  useUpdateAnnouncementMutation,
  useDeleteAnnouncementMutation,
} = announcementsApi;
