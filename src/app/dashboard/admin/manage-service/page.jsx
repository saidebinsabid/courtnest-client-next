"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaPlus, FaEdit, FaTrash, FaExclamationCircle } from "react-icons/fa";
import Swal from "sweetalert2";
import Loading from "@/components/ui/Loading";
import ServiceFormModal from "@/components/service/ServiceFormModal";
import AdminRoute from "@/routes/AdminRoute";
import {
  useGetServicesQuery,
  useUpdateServiceMutation,
  useDeleteServiceMutation,
} from "@/redux/api/servicesApi";

const ManageServicesPage = () => {
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState(null);

  const { data: services = [], isLoading } = useGetServicesQuery();
  const [updateService] = useUpdateServiceMutation();
  const [deleteService] = useDeleteServiceMutation();

  const toggleHome = async (service) => {
    try {
      await updateService({ id: service._id, showOnHome: !service.showOnHome }).unwrap();
    } catch {
      Swal.fire("Error", "Could not update.", "error");
    }
  };

  const handleDelete = async (service) => {
    const ok = await Swal.fire({
      title: "Delete service?",
      text: service.title,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#ef4444",
    });
    if (!ok.isConfirmed) return;
    try {
      await deleteService(service._id).unwrap();
      Swal.fire({ icon: "success", title: "Deleted", timer: 1200, showConfirmButton: false });
    } catch {
      Swal.fire("Error", "Could not delete.", "error");
    }
  };

  if (isLoading) return <Loading />;

  return (
    <AdminRoute>
      <div className="w-full max-w-7xl mx-auto space-y-6 py-6 text-zinc-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">Manage Services</h1>
            <p className="text-zinc-400 text-sm mt-1">
              Create services and choose which ones appear on the homepage.
            </p>
          </div>
          <button onClick={() => setAdding(true)} className="btn btn-primary btn-sm">
            <FaPlus /> Add Service
          </button>
        </div>

        {services.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
            <FaExclamationCircle className="text-5xl text-[#a3e635]/85 mb-4" />
            <h3 className="text-xl font-semibold text-white">No services yet</h3>
            <p className="text-zinc-500 text-sm mt-1">Add your first service to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service._id} className="rounded-2xl bg-[#121214] border border-white/10 overflow-hidden flex flex-col">
                <div className="relative h-40">
                  <Image src={service.image} alt={service.title} fill unoptimized sizes="(max-width: 1024px) 50vw, 33vw" className="object-cover" />
                  {service.showOnHome && (
                    <span className="absolute top-3 left-3 badge">On Homepage</span>
                  )}
                </div>
                <div className="p-4 flex flex-col flex-1 gap-2">
                  <h3 className="font-bold text-white">{service.title}</h3>
                  <p className="text-xs text-zinc-400 line-clamp-2">{service.description}</p>
                  <div className="text-xs text-zinc-500">
                    {service.category}{service.price != null ? ` · $${service.price}` : ""}
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer select-none mt-1">
                    <input type="checkbox" checked={!!service.showOnHome} onChange={() => toggleHome(service)} className="checkbox checkbox-sm" />
                    <span className="text-xs text-zinc-300">Show on homepage</span>
                  </label>

                  <div className="flex gap-2 mt-auto pt-3">
                    <button onClick={() => setEditing(service)} className="btn btn-secondary btn-sm flex-1">
                      <FaEdit /> Edit
                    </button>
                    <button onClick={() => handleDelete(service)} className="btn btn-error btn-sm flex-1">
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {adding && (
          <ServiceFormModal isOpen={adding} onClose={() => setAdding(false)} />
        )}
        {editing && (
          <ServiceFormModal isOpen={!!editing} onClose={() => setEditing(null)} service={editing} />
        )}
      </div>
    </AdminRoute>
  );
};

export default ManageServicesPage;
