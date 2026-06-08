"use client";

import { useContext } from "react";
import { useSelector } from "react-redux";
import { AuthContext } from "@/provider/AuthProvider";
import { selectUser, selectAuthLoading } from "@/redux/features/auth/authSlice";

/**
 * Single entry point for auth: reactive state comes from the Redux store,
 * imperative methods come from AuthProvider's context.
 */
const useAuth = () => {
  const methods = useContext(AuthContext);
  const user = useSelector(selectUser);
  const loading = useSelector(selectAuthLoading);

  return { user, loading, ...methods };
};

export default useAuth;
