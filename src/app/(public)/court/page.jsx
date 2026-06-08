import CourtClient from "./CourtClient";

export const metadata = {
  title: "Book a Court | CourtNest",
  description:
    "Browse all available sports courts at CourtNest — tennis, badminton, football, basketball, cricket, hockey and more. Real-time availability, instant booking.",
  openGraph: {
    title: "Book a Court | CourtNest",
    description: "Available courts for tennis, badminton, football and more. Book instantly.",
    type: "website",
  },
};

export default function CourtPage() {
  return <CourtClient />;
}
