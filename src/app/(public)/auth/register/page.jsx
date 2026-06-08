import { Suspense } from "react";
import RegisterClient from "./RegisterClient";
import Loading from "@/components/ui/Loading";

export const metadata = {
  title: "Create Account | CourtNest",
  description: "Join CourtNest — create your account to start booking premium sports courts and managing your memberships.",
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<Loading />}>
      <RegisterClient />
    </Suspense>
  );
}
