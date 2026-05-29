import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Hyderabad Properties Consultant.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="May 29, 2026"
      sections={[
        {
          heading: "Website Use",
          body: "This website provides real estate consulting information for property buyers, renters, sellers, and investors. Property information, prices, availability, images, and descriptions are indicative and should be verified before any decision.",
        },
        {
          heading: "Consulting Scope",
          body: "Hyderabad Properties Consultant may help users compare property options, schedule visits, and coordinate with relevant parties, but final purchase, rent, or investment decisions remain the user's responsibility.",
        },
        {
          heading: "No Guarantee",
          body: "We aim to provide accurate and helpful information, but we do not guarantee property availability, pricing, approval, returns, appreciation, rental income, or loan eligibility.",
        },
      ]}
    />
  );
}
