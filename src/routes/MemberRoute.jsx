"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Loading from "@/components/ui/Loading";
import useUserRole from "@/hooks/useUserRole";
import useAuth from "@/hooks/useAuth";

const MemberRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { role, roleLoading } = useUserRole();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !roleLoading && (!user || role !== "member")) {
      router.push("/forbidden");
    }
  }, [user, role, loading, roleLoading, router]);

  if (loading || roleLoading) return <Loading />;
  if (!user || role !== "member") return null;

  return children;
};

export default MemberRoute;
