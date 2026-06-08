import AboutUsClient from "./AboutUsClient";

export const metadata = {
  title: "About Us | CourtNest",
  description:
    "Learn about CourtNest — our mission to provide accessible, well-maintained, and professional sports court facilities with modern booking convenience.",
  openGraph: {
    title: "About Us | CourtNest",
    description: "Professional sports court management — our story, mission, and team.",
    type: "website",
  },
};

export default function AboutUsPage() {
  return <AboutUsClient />;
}
