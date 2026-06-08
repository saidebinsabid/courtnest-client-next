"use client";

import React, { useState } from "react";
import { FaPlus, FaExclamationCircle } from "react-icons/fa";
import { useGetCouponsQuery } from "@/redux/api/couponsApi";
import AddCouponModal from "@/components/coupon/AddCouponModal";
import UpdateCouponModal from "@/components/coupon/UpdateCouponModal";
import CouponCard from "@/components/coupon/CouponCard";
import Loading from "@/components/ui/Loading";
import ModernPagination from "@/components/ui/ModernPagination";
import AdminRoute from "@/routes/AdminRoute";

const ManageCouponPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const isUpdateModalOpen = Boolean(editingCoupon);
  const closeUpdateModal = () => setEditingCoupon(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const {
    data: coupons = [],
    isLoading,
    isFetching,
  } = useGetCouponsQuery();

  if (isLoading || isFetching) return <Loading />;

  return (
    <AdminRoute>
      <div className="w-full max-w-7xl mx-auto space-y-6 py-6 text-zinc-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Manage Coupons</h1>
            <p className="text-zinc-400 text-sm mt-1">Configure and manage active discount coupons.</p>
          </div>

          <button
            className="flex items-center gap-2 bg-[#a3e635] hover:bg-[#bef264] text-black px-5 py-3 rounded-xl font-bold text-sm transition-all duration-150 cursor-pointer shadow"
            onClick={() => setIsModalOpen(true)}
          >
            <FaPlus /> Add New Coupon
          </button>
        </div>

        {isModalOpen && (
          <AddCouponModal
            isOpen={isModalOpen}
            closeModal={() => setIsModalOpen(false)}
           
          />
        )}

        {coupons.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 bg-zinc-900/40 border border-zinc-850 rounded-2xl">
            <FaExclamationCircle className="text-5xl text-[#a3e635]/85 mb-4" />
            <h3 className="text-xl font-semibold text-white">
              No coupons added yet
            </h3>
            <p className="text-zinc-500 text-sm mt-1">
              Please add a new coupon to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
            {coupons
              .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
              .map((coupon) => (
                <CouponCard
                  key={coupon._id}
                  coupon={coupon}
                 
                  setEditingCoupon={setEditingCoupon}
                />
              ))}
          </div>
        )}

        {isUpdateModalOpen && (
          <UpdateCouponModal
            isOpen={isUpdateModalOpen}
            closeModal={closeUpdateModal}
            coupon={editingCoupon}
           
          />
        )}

      <ModernPagination
        pageCount={Math.ceil(coupons.length / itemsPerPage)}
        onPageChange={({ selected }) => setCurrentPage(selected + 1)}
        forcePage={currentPage - 1}
        layoutId="admin-manage-coupons-pagination"
      />
      </div>
    </AdminRoute>
  );
};

export default ManageCouponPage;
