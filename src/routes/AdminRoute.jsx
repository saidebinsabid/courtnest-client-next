"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Loading from "@/components/ui/Loading";
import useUserRole from "@/hooks/useUserRole";
import useAuth from "@/hooks/useAuth";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { role, roleLoading } = useUserRole();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !roleLoading && (!user || role !== "admin")) {
      router.push("/forbidden");
    }
  }, [user, role, loading, roleLoading, router]);

  if (loading || roleLoading) return <Loading />;
  if (!user || role !== "admin") return null;

  return children;
};

export default AdminRoute;
