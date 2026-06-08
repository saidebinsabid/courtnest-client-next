import ContactClient from "./ContactClient";

export const metadata = {
  title: "Contact Us | CourtNest",
  description:
    "Get in touch with the CourtNest team. Questions about bookings, memberships, coaching or facilities — we usually reply the same day.",
  openGraph: {
    title: "Contact Us | CourtNest",
    description: "Reach the CourtNest team for booking, membership or coaching queries.",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
