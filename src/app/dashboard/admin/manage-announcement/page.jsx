"use client";

import React, { useState } from "react";
import { FaExclamationCircle, FaPlus } from "react-icons/fa";
import Loading from "@/components/ui/Loading";
import AddAnnouncementModal from "@/components/announcement/AddAnnouncementModal";
import AnnouncementCard from "@/components/announcement/AnnouncementCard";
import UpdateAnnouncementModal from "@/components/announcement/UpdateAnnouncementModal";
import Swal from "sweetalert2";
import ModernPagination from "@/components/ui/ModernPagination";
import AdminRoute from "@/routes/AdminRoute";
import {
  useGetAnnouncementsQuery,
  useDeleteAnnouncementMutation,
} from "@/redux/api/announcementsApi";

const ManageAnnouncementPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState(null);
  const isUpdateModalOpen = Boolean(editingAnnouncement);
  const closeUpdateModal = () => setEditingAnnouncement(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const {
    data: announcements = [],
    isLoading,
    isFetching,
  } = useGetAnnouncementsQuery();
  const [deleteAnnouncement] = useDeleteAnnouncementMutation();

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This will delete the announcement.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      background: "#0e0e11",
      color: "#f4f4f5",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#27272a",
    });

    if (confirm.isConfirmed) {
      try {
        await deleteAnnouncement(id).unwrap();
        Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Announcement has been deleted.",
          background: "#0e0e11",
          color: "#f4f4f5",
        });
      } catch (err) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to delete announcement",
          background: "#0e0e11",
          color: "#f4f4f5",
        });
      }
    }
  };

  if (isLoading || isFetching) return <Loading />;

  // Calculate total pages
  const pageCount = Math.ceil(announcements.length / itemsPerPage);

  // Slice data for current page
  const paginatedAnnouncements = announcements.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <AdminRoute>
      <div className="w-full max-w-7xl mx-auto space-y-6 py-6 text-zinc-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Announcements</h1>
            <p className="text-zinc-400 text-sm mt-1">Manage announcements and broadcast notifications.</p>
          </div>

          <button
            className="flex items-center gap-2 bg-[#a3e635] hover:bg-[#bef264] text-black px-5 py-3 rounded-xl font-bold text-sm transition-all duration-150 cursor-pointer shadow"
            onClick={() => setIsModalOpen(true)}
          >
            <FaPlus /> Add Announcement
          </button>
        </div>

        {/* Add Modal */}
        {isModalOpen && (
          <AddAnnouncementModal
            isOpen={isModalOpen}
            closeModal={() => setIsModalOpen(false)}
           
          />
        )}

        {/* List or Empty Message */}
        {announcements.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 bg-zinc-900/40 border border-zinc-850 rounded-2xl">
            <FaExclamationCircle className="text-5xl text-[#a3e635]/85 mb-4" />
            <h3 className="text-xl font-semibold text-white">No announcements yet</h3>
            <p className="text-zinc-500 text-sm mt-1">Add a new announcement to notify users.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
            {paginatedAnnouncements.map((announcement) => (
              <AnnouncementCard
                key={announcement._id}
                announcement={announcement}
               
                onEdit={setEditingAnnouncement}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {/* Update modal */}
        {isUpdateModalOpen && (
          <UpdateAnnouncementModal
            key={editingAnnouncement?._id}
            isOpen={isUpdateModalOpen}
            closeModal={closeUpdateModal}
            announcement={editingAnnouncement}
          />
        )}

      <ModernPagination
        pageCount={pageCount}
        onPageChange={({ selected }) => setCurrentPage(selected + 1)}
        forcePage={currentPage - 1}
        layoutId="admin-manage-announcements-pagination"
      />
      </div>
    </AdminRoute>
  );
};

export default ManageAnnouncementPage;
