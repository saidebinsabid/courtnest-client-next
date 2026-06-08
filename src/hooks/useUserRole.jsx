"use client";

import { useContext } from "react";
import { useSelector } from "react-redux";
import { AuthContext } from "@/provider/AuthProvider";
import {
  selectRole,
  selectRoleLoading,
  selectAuthLoading,
} from "@/redux/features/auth/authSlice";

/**
 * Role is fetched once after login by AuthProvider and stored in Redux.
 * `refetch` re-pulls it (e.g. after a user is promoted to member).
 */
const useUserRole = () => {
  const { refreshRole } = useContext(AuthContext);
  const role = useSelector(selectRole);
  const roleLoading = useSelector(selectRoleLoading);
  const authLoading = useSelector(selectAuthLoading);

  return { role, roleLoading: authLoading || roleLoading, refetch: refreshRole };
};

export default useUserRole;
