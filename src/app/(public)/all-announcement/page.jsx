import AnnouncementsClient from "./AnnouncementsClient";

export const metadata = {
  title: "Announcements | CourtNest",
  description:
    "Stay up to date with the latest CourtNest announcements — events, alerts, maintenance schedules and platform updates.",
  openGraph: {
    title: "Announcements | CourtNest",
    description: "Events, alerts, maintenance and updates from CourtNest.",
    type: "website",
  },
};

export default function AnnouncementsPage() {
  return <AnnouncementsClient />;
}
