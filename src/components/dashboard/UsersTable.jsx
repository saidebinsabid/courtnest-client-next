"use client";

import React, { useState } from "react";
import ModernPagination from "@/components/ui/ModernPagination";
import { motion } from "framer-motion";

const ITEMS_PER_PAGE = 10;

const UsersTable = ({ users, onDelete, showDelete }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const offset = currentPage * ITEMS_PER_PAGE;
  const currentUsers = users.slice(offset, offset + ITEMS_PER_PAGE);

  return (
    <div className="w-full text-zinc-100">
      <div className="overflow-x-auto overflow-y-hidden shadow-xl rounded-2xl border border-zinc-800/60">
        <table className="table w-full bg-zinc-900/80 border-collapse">
          <thead className="bg-zinc-950/80 text-zinc-300 border-b border-zinc-800/60">
            <tr>
              <th className="px-6 py-4 text-left font-semibold text-sm">#</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Name</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Email</th>
              <th className="px-6 py-4 text-left font-semibold text-sm">Role</th>
              {showDelete && <th className="px-6 py-4 text-left font-semibold text-sm">Action</th>}
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user, index) => (
              <motion.tr
                key={user._id}
                className={`border-b border-zinc-800/40 ${
                  index % 2 === 0 ? "bg-zinc-950/25" : "bg-transparent"
                } hover:bg-zinc-800/20`}
                whileHover={{ scale: 1.002 }}
                transition={{ duration: 0.2 }}
              >
                <td className="px-6 py-4 text-zinc-400 text-sm">{offset + index + 1}</td>
                <td className="px-6 py-4 font-semibold text-sm text-white">{user.name}</td>
                <td className="px-6 py-4 text-zinc-300 text-sm">{user.email}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="bg-[#a3e635]/10 text-[#a3e635] px-3 py-1 text-xs rounded-full uppercase font-bold border border-[#a3e635]/20">
                    {user.role}
                  </span>
                </td>
                {showDelete && (
                  <td className="px-6 py-4 text-sm">
                    <button
                      type="button"
                      onClick={() => onDelete(user._id)}
                      className="px-4 py-2 bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 hover:border-red-500 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <ModernPagination
        pageCount={Math.ceil(users.length / ITEMS_PER_PAGE)}
        onPageChange={({ selected }) => setCurrentPage(selected)}
        forcePage={currentPage}
        layoutId="users-table-pagination"
      />
    </div>
  );
};

export default UsersTable;
