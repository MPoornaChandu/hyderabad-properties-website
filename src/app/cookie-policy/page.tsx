import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie Policy for Hyderabad Properties Consultant website.",
};

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated="May 29, 2026"
      sections={[
        {
          heading: "What Cookies Do",
          body: "Cookies help remember preferences, improve website usability, analyze website traffic, and support relevant content for property seekers.",
        },
        {
          heading: "Cookie Categories",
          body: "Necessary cookies support core functionality. Analytics cookies help us understand usage. Marketing cookies may support personalized communication and campaign measurement.",
        },
        {
          heading: "Managing Preferences",
          body: "You can accept, reject, or manage cookie preferences through the website banner. Your selected preference is stored locally in your browser.",
        },
      ]}
    />
  );
}
