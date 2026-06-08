"use client";

import React, { useState } from "react";
import { FaExclamationCircle, FaPlus } from "react-icons/fa";
import { useGetCourtsQuery } from "@/redux/api/courtsApi";
import AddCourtModal from "@/components/court/AddCourtModal";
import UpdateCourtModal from "@/components/court/UpdateCourtModal";
import CreatedCourtCard from "@/components/court/CreatedCourtCard";
import Loading from "@/components/ui/Loading";
import ModernPagination from "@/components/ui/ModernPagination";
import AdminRoute from "@/routes/AdminRoute";

const ManageCourtsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourt, setEditingCourt] = useState(null);
  const isUpdateModalOpen = Boolean(editingCourt);
  const closeUpdateModal = () => setEditingCourt(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const {
    data: courts = [],
    isLoading,
    isFetching,
  } = useGetCourtsQuery(selectedCategory);

  const categories = [
    { label: "All Courts", value: "all" },
    { label: "Tennis", value: "Tennis" },
    { label: "Badminton", value: "Badminton" },
    { label: "Football", value: "Football" },
    { label: "Cricket", value: "Cricket" },
    { label: "Hockey", value: "Hockey" },
    { label: "Basketball", value: "Basketball" },
  ];

  if (isLoading || isFetching) {
    return <Loading />;
  }

  return (
    <AdminRoute>
      <div className="w-full max-w-7xl mx-auto space-y-6 py-6 text-zinc-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Manage Courts</h1>
            <p className="text-zinc-400 text-sm mt-1">Add, update, and manage club playing fields.</p>
          </div>

          <div className="flex items-center gap-4 w-full sm:w-auto">
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-100 focus:outline-none focus:border-[#a3e635] transition-all duration-200 cursor-pointer text-sm font-semibold"
            >
              {categories.map((category, idx) => (
                <option key={idx} value={category.value} className="bg-zinc-950">
                  {category.label}
                </option>
              ))}
            </select>

            <button
              className="flex items-center gap-2 bg-[#a3e635] hover:bg-[#bef264] text-black px-5 py-3 rounded-xl font-bold text-sm transition-all duration-150 cursor-pointer shadow"
              onClick={() => setIsModalOpen(true)}
            >
              <FaPlus /> Add Court
            </button>
          </div>
        </div>

        {isModalOpen && (
          <AddCourtModal
            isOpen={isModalOpen}
            closeModal={() => setIsModalOpen(false)}
           
          />
        )}

        {courts.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 bg-zinc-900/40 border border-zinc-850 rounded-2xl">
            <FaExclamationCircle className="text-5xl text-[#a3e635]/85 mb-4" />
            <h3 className="text-xl font-semibold text-white">
              No courts added yet
            </h3>
            <p className="text-zinc-500 text-sm mt-1">
              Please add a new court in this category to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {courts
              .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
              .map((court) => (
                <CreatedCourtCard
                  key={court._id}
                  court={court}
                 
                  setEditingCourt={setEditingCourt}
                />
              ))}
          </div>
        )}

        {isUpdateModalOpen && (
          <UpdateCourtModal
            key={editingCourt?._id}
            isOpen={isUpdateModalOpen}
            closeModal={closeUpdateModal}
            court={editingCourt}
          />
        )}

      <ModernPagination
        pageCount={Math.ceil(courts.length / itemsPerPage)}
        onPageChange={({ selected }) => setCurrentPage(selected + 1)}
        forcePage={currentPage - 1}
        layoutId="dashboard-manage-courts-pagination"
      />
      </div>
    </AdminRoute>
  );
};

export default ManageCourtsPage;
