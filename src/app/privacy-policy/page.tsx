import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Hyderabad Properties Consultant real estate lead-generation website.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="May 29, 2026"
      sections={[
        {
          heading: "Information We Collect",
          body: "We may collect your name, phone number, email address, preferred location, budget, and message when you submit an enquiry or request a callback.",
        },
        {
          heading: "How We Use Information",
          body: "We use enquiry details to contact you, understand your property requirement, suggest relevant options, coordinate site visits, and improve our consulting experience.",
        },
        {
          heading: "Sharing and Security",
          body: "We do not sell personal information. Information may be shared only with relevant property, loan, or documentation partners when required to respond to your request.",
        },
      ]}
    />
  );
}
