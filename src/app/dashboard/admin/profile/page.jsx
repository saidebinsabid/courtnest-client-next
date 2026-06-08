"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useGetAdminStatsQuery } from "@/redux/api/statsApi";
import { useUpdateProfileMutation } from "@/redux/api/usersApi";
import { motion, AnimatePresence } from "framer-motion";
import ProfileCard from "@/components/dashboard/ProfileCard";
import Loading from "@/components/ui/Loading";

// recharts is heavy; load it only on the client when the admin opens this page.
const AdminLineChart = dynamic(() => import("@/components/dashboard/AdminLineChart"), {
  ssr: false,
  loading: () => (
    <div className="h-[300px] w-full bg-zinc-900/40 rounded-xl animate-pulse" />
  ),
});
import { parseMongoDate } from "@/utils/parseMongoDate";
import useAuth from "@/hooks/useAuth";
import { FaUsers, FaUsersCog, FaThLarge, FaEdit, FaCamera, FaSpinner, FaTimes } from "react-icons/fa";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { storage } from "@/firebase/firebase.config";
import Swal from "sweetalert2";

const AdminProfile = () => {
  const { user, updateUser } = useAuth();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { data: stats = {}, isLoading } = useGetAdminStatsQuery(user?.email, {
    skip: !user?.email,
  });
  const [updateProfile] = useUpdateProfileMutation();

  if (isLoading) return <Loading />;

  const {
    name = "",
    email = "",
    photoURL = "",
    registerd_at: registered_at,
    totalUsers = 0,
    totalMembers = 0,
    totalCourts = 0,
    chartData = [],
  } = stats;

  const registeredAtDate = parseMongoDate(registered_at);

  const openEditModal = () => {
    setEditName(name || user?.displayName || "");
    setImagePreview(photoURL || user?.photoURL || "");
    setSelectedFile(null);
    setUploadProgress(0);
    setIsEditModalOpen(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!editName.trim()) {
      Swal.fire("Error", "Name field cannot be empty", "error");
      return;
    }

    setIsSubmitting(true);
    let finalPhotoURL = photoURL || user?.photoURL || "";

    try {
      if (selectedFile) {
        // Start Firebase Storage Upload
        const storageRef = ref(storage, `profiles/${user.email}/${Date.now()}_${selectedFile.name}`);
        const uploadTask = uploadBytesResumable(storageRef, selectedFile);

        await new Promise((resolve, reject) => {
          uploadTask.on(
            "state_changed",
            (snapshot) => {
              const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              setUploadProgress(Math.round(progress));
            },
            (error) => {
              console.error("Firebase Storage Upload Error:", error);
              reject(error);
            },
            async () => {
              finalPhotoURL = await getDownloadURL(uploadTask.snapshot.ref);
              resolve();
            }
          );
        });
      }

      // 1. Update Firebase User Profile
      await updateUser({
        displayName: editName,
        photoURL: finalPhotoURL,
      });

      // 2. Update backend profile (auto-refreshes the stats via cache tags)
      await updateProfile({ name: editName, photoURL: finalPhotoURL }).unwrap();

      Swal.fire({
        icon: "success",
        title: "Profile Updated",
        text: "Your profile has been successfully saved to the database.",
        timer: 2000,
        showConfirmButton: false,
      });

      setIsEditModalOpen(false);
    } catch (err) {
      console.error("Update profile error:", err);
      Swal.fire("Failed", `Could not update profile: ${err.message}`, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-10 py-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard Overview</h1>
        <p className="text-zinc-400 text-sm mt-1">Manage system operations and view key metrics.</p>
      </div>

      {/* Stats Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {[
          {
            title: "Total Users",
            value: totalUsers,
            icon: <FaUsers className="text-2xl text-[#df4f15]" />,
            bg: "from-[#df4f15]/10 to-transparent",
            border: "border-[#df4f15]/20",
          },
          {
            title: "Total Members",
            value: totalMembers,
            icon: <FaUsersCog className="text-2xl text-lime-400" />,
            bg: "from-lime-500/10 to-transparent",
            border: "border-lime-500/20",
          },
          {
            title: "Total Courts",
            value: totalCourts,
            icon: <FaThLarge className="text-2xl text-amber-500" />,
            bg: "from-amber-500/10 to-transparent",
            border: "border-amber-500/20",
          },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            className={`flex items-center justify-between p-6 rounded-2xl bg-gradient-to-tr ${stat.bg} bg-zinc-900/80 border ${stat.border} shadow-lg`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
          >
            <div className="space-y-1">
              <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">{stat.title}</p>
              <h3 className="text-3xl font-extrabold text-white">{stat.value}</h3>
            </div>
            <div className="p-3 bg-zinc-950/50 rounded-xl border border-zinc-800/60">{stat.icon}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Panel Content: Card & Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Profile Details Block */}
        <div className="lg:col-span-5 flex flex-col items-center gap-6">
          <div className="w-full relative">
            <ProfileCard
              name={name || user?.displayName}
              email={email}
              photoURL={photoURL || user?.photoURL}
              dateLabel="Member Since"
              date={registeredAtDate}
            />
            {/* Edit Trigger Overlay Button */}
            <div className="flex justify-center mt-4">
              <button
                onClick={openEditModal}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#a3e635] hover:bg-[#a3e635] text-black font-semibold text-sm rounded-xl transition-all duration-200 shadow-md cursor-pointer"
              >
                <FaEdit />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>
        </div>

        {/* Recharts Analytics Panel */}
        <div className="lg:col-span-7">
          <motion.div
            className="w-full bg-zinc-900/80 border border-zinc-800/60 p-6 rounded-2xl shadow-xl backdrop-blur-md"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -2 }}
          >
            <h3 className="text-lg font-bold text-white mb-4">Resource Distribution & Sales Analytics</h3>
            <AdminLineChart data={chartData} />
          </motion.div>
        </div>
      </div>

      {/* Edit Profile Glassmorphic Dialog Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
              className="bg-[#0e0e10] border border-zinc-800/60 max-w-md w-full rounded-2xl shadow-2xl overflow-hidden text-zinc-100"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/60">
                <h3 className="text-lg font-bold text-white">Edit Admin Profile</h3>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-zinc-400 hover:text-white transition-all duration-150 cursor-pointer"
                >
                  <FaTimes className="text-lg" />
                </button>
              </div>

              {/* Edit Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Profile Image Picker & Preview */}
                <div className="flex flex-col items-center gap-3">
                  <div className="relative group cursor-pointer">
                    <Image
                      src={imagePreview || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"}
                      alt="Preview"
                      width={96}
                      height={96}
                      unoptimized
                      className="w-24 h-24 rounded-full border-2 border-[#a3e635] object-cover group-hover:opacity-75 transition-all duration-200"
                    />
                    <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer">
                      <FaCamera className="text-white text-xl" />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <p className="text-xs text-zinc-500">Click avatar to select image</p>
                </div>

                {/* Input Fields */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 bg-zinc-950/50 border border-zinc-800/50 rounded-xl text-zinc-100 placeholder:text-zinc-650 focus:outline-none focus:border-[#a3e635] transition-all duration-200"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    className="w-full px-4 py-3 bg-zinc-950/20 border border-zinc-800/20 rounded-xl text-zinc-500 cursor-not-allowed"
                    disabled
                    readOnly
                  />
                  <p className="text-[10px] text-zinc-500">Email cannot be modified.</p>
                </div>

                {/* Upload Progress Bar */}
                {selectedFile && uploadProgress > 0 && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-zinc-400">
                      <span>Uploading Image...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-zinc-950 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-[#a3e635] h-full rounded-full transition-all duration-150"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Form Buttons */}
                <div className="flex gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="flex-1 py-3 px-4 bg-zinc-950 border border-zinc-800/60 text-zinc-300 text-sm font-semibold rounded-xl hover:bg-zinc-800 transition-all duration-150 cursor-pointer"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 px-4 bg-[#a3e635] text-black text-sm font-semibold rounded-xl hover:bg-[#a3e635] transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <FaSpinner className="animate-spin text-sm" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <span>Save Changes</span>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminProfile;
