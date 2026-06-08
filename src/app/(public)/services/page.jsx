import ServicesClient from "./ServicesClient";

export const metadata = {
  title: "Our Services | CourtNest",
  description:
    "Browse CourtNest services — hourly court rentals, professional coaching, gear rental, group training and more. Find what fits your game.",
  openGraph: {
    title: "Our Services | CourtNest",
    description: "Court rentals, coaching, gear rental and group training at CourtNest.",
    type: "website",
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
