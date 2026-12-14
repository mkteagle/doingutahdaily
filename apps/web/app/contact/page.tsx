import { ContactPage } from "@/components/screens/ContactPage";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/pageMetadata";

export const metadata: Metadata = {
  ...pageMetadata({
    path: "/contact",
    title: "Contact and Partnerships",
    description: "Contact Doing Utah Daily about family-friendly Utah venues, events, editorial features, and partnerships.",
  }),
  keywords: ["Utah partnerships", "event partnerships Utah", "Utah marketing", "Utah event promotion", "collaborate Utah", "Utah venue promotion"],
};

export default function Page() {
  return <ContactPage />;
}
