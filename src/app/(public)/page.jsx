import HomeClient from "./HomeClient";

export const metadata = {
  title: "CourtNest — Premium Court Rentals & Sports Booking",
  description:
    "Book premium sports courts instantly — tennis, badminton, football, basketball and more. Professional facilities, easy online booking, real-time availability.",
  openGraph: {
    title: "CourtNest — Premium Court Rentals",
    description: "Book your court today. Tennis, badminton, football and more.",
    type: "website",
  },
};

export default function Home() {
  return <HomeClient />;
}
