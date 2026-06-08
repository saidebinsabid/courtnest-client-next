"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import useUserRole from "@/hooks/useUserRole";
import Loading from "@/components/ui/Loading";

export default function DashboardHome() {
  const { role, roleLoading } = useUserRole();
  const router = useRouter();

  useEffect(() => {
    if (!roleLoading && role) {
      if (role === "user") {
        router.replace("/dashboard/user/profile");
      } else if (role === "member") {
        router.replace("/dashboard/member/profile");
      } else if (role === "admin") {
        router.replace("/dashboard/admin/profile");
      } else {
        router.replace("/forbidden");
      }
    }
  }, [role, roleLoading, router]);

  return <Loading />;
}
