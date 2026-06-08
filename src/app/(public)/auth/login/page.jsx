import { Suspense } from "react";
import LoginClient from "./LoginClient";
import Loading from "@/components/ui/Loading";

export const metadata = {
  title: "Login | CourtNest",
  description: "Sign in to your CourtNest account to book courts, manage memberships and track your bookings.",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <Suspense fallback={<Loading />}>
      <LoginClient />
    </Suspense>
  );
}
