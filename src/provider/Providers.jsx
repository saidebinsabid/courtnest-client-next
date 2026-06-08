"use client";

import React from "react";
import StoreProvider from "@/redux/StoreProvider";
import AuthProvider from "@/provider/AuthProvider";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Redux Toolkit owns everything now: RTK Query handles SERVER state (data
// fetching + cache + invalidation) while plain slices hold CLIENT state
// (auth identity, role, UI). The Redux store is provided by StoreProvider.
export default function Providers({ children }) {
  return (
    <StoreProvider>
      <AuthProvider>
        {children}
        <ToastContainer position="top-right" autoClose={3000} />
      </AuthProvider>
    </StoreProvider>
  );
}
