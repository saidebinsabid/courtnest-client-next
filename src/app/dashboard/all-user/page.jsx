"use client";

import React, { useState } from "react";
import UsersTable from "@/components/dashboard/UsersTable";
import Loading from "@/components/ui/Loading";
import { FaUserSlash } from "react-icons/fa";
import { useGetUsersQuery } from "@/redux/api/usersApi";

const AllUsers = () => {
  const [search, setSearch] = useState("");

  const { data: users = [], isLoading } = useGetUsersQuery();

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) return <Loading />;

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 py-6 text-zinc-100">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">All Registered Users</h1>
        <p className="text-zinc-400 text-sm mt-1">View list of all registered users on the platform.</p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email"
          className="w-full md:w-1/3 px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#a3e635] transition-all duration-200"
        />
      </div>

      {filteredUsers.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-zinc-900/40 border border-zinc-850 rounded-2xl">
          <FaUserSlash className="text-5xl text-[#a3e635]/85 mb-4" />
          <h2 className="text-xl font-semibold text-white">No users found</h2>
          <p className="text-zinc-500 text-sm mt-1">Try adjusting your search term.</p>
        </div>
      ) : (
        <UsersTable users={filteredUsers} showDelete={false} />
      )}
    </div>
  );
};

export default AllUsers;
