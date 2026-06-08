import { FaLock } from "react-icons/fa";
import Link from "next/link";

export const metadata = {
  title: "Access Denied | CourtNest",
  description: "You do not have permission to access this page.",
  robots: { index: false },
};

export default function Forbidden() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-200 text-center px-4 text-black">
      <FaLock className="text-6xl text-error mb-4" />
      <h1 className="text-4xl font-bold text-error">403 — Forbidden</h1>
      <p className="text-lg text-gray-600 mt-2 max-w-md">
        Sorry, you do not have permission to access this page. Please contact an
        administrator if you believe this is a mistake.
      </p>
      <Link href="/" className="mt-6">
        <button className="btn btn-primary font-semibold">Go to Home</button>
      </Link>
    </div>
  );
}
