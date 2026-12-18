import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/layout/LegalPage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  // Bare — the root layout's title template appends the brand name.
  title: "Privacy Policy",
  description: `How ${siteConfig.brand.name} collects, uses, and protects your personal information.`,
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

/**
 * Copy describes what the site genuinely does today: the contact form (name,
 * email, goal, message — delivered by Resend), GA4 analytics, Calendly and
 * WhatsApp for bookings and chat, and Vercel hosting. Keep it in sync when a
 * form field, processor, or tracking tool changes — a policy that contradicts
 * the site is worse than none.
 */
const sections: LegalSection[] = [
  {
    heading: "Who We Are",
    body: [
      `${siteConfig.brand.name} is an online fitness coaching and nutrition service run by Faisal Noor, a certified fitness coach based in ${siteConfig.brand.countryName}. In this policy, "we", "us" and "our" refer to ${siteConfig.brand.name}, and "you" refers to anyone who visits this website or uses our services.`,
    ],
  },
  {
    heading: "Information You Give Us",
    body: [
      "We collect only the information you choose to share with us. When you submit the contact form, we receive:",
    ],
    bullets: [
      "Your name",
      "Your email address",
      "The fitness goal you select",
      "The content of your message",
    ],
  },
  {
    heading: "Information Clients Share During Coaching",
    body: [
      "If you become a client, we will ask for the details needed to build a safe and effective plan. This can include your age, height, weight, body measurements, progress photos, eating habits, training history, injuries, and relevant health or medical information.",
      "Health information is sensitive, so we use it only to design and adjust your plan, never share it with anyone else without your permission, and you can choose not to provide any detail you are uncomfortable sharing.",
    ],
  },
  {
    heading: "Information Collected Automatically",
    body: [
      "We use Google Analytics to understand how visitors use this website — for example, which pages are read, how long people stay, and which buttons are clicked. Google Analytics uses cookies and collects information such as your approximate location (city or country), device type, browser, and the pages you visit. It does not give us your name or contact details.",
      "Our hosting provider, Vercel, also keeps standard server logs, which include IP addresses, to keep the site secure and running.",
      "You can block or delete cookies in your browser settings, or opt out of Google Analytics on every website by installing Google's opt-out browser add-on. The site will continue to work normally.",
    ],
  },
  {
    heading: "How We Use Your Information",
    body: ["We use your information to:"],
    bullets: [
      "Reply to your enquiry",
      "Schedule consultations and deliver the coaching, diet, or training plan you have paid for",
      "Track your progress and adjust your plan over time",
      "Understand and improve how the website performs",
      "Meet any legal, tax, or accounting obligations",
    ],
  },
  {
    heading: "What We Never Do",
    body: [
      "We do not sell, rent, or trade your personal information. We do not use your details for advertising, and we will not add you to a marketing list without your explicit consent. Progress photos or testimonials are only ever shown publicly with your written permission.",
    ],
  },
  {
    heading: "Third-Party Services",
    body: [
      "We rely on a small number of trusted services to run this website and our coaching. Each one processes data under its own privacy policy:",
    ],
    bullets: [
      "Vercel — website hosting",
      "Google Analytics — anonymous website usage statistics",
      "Resend — delivers contact form messages to our inbox",
      "Calendly — consultation booking and scheduling",
      "WhatsApp — messaging, if you choose to contact us there",
    ],
  },
  {
    heading: "Data Retention",
    body: [
      "We keep enquiry emails and client records for as long as needed to respond to you, deliver your plan, and keep a record of our work together. Client records are deleted on request once your plan has ended, unless we need to keep certain details for legal or accounting reasons. Google Analytics data is deleted automatically at the end of the retention period set in our account, which is never longer than 14 months.",
    ],
  },
  {
    heading: "How We Protect Your Information",
    body: [
      "This website is served only over a secure HTTPS connection, and access to client information is limited to the coach delivering your plan. No method of storing or sending data online is completely secure, but we take reasonable steps to protect what you share with us.",
    ],
  },
  {
    heading: "Your Rights",
    body: [
      "You can ask us at any time to see the personal information we hold about you, correct it, or delete it, and you can object to how we use it. To make a request, email us at the address below and we will respond within 30 days.",
    ],
  },
  {
    heading: "Children's Privacy",
    body: [
      "Our services are intended for adults. We do not knowingly collect information from anyone under 16. Clients aged 16 or 17 may only enrol with a parent or guardian's consent. If you believe a child has sent us personal information, please contact us so we can remove it.",
    ],
  },
  {
    heading: "Changes to This Policy",
    body: [
      "We may update this policy when our services or the tools we use change. The date at the top of this page shows the most recent revision.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`This policy explains what information ${siteConfig.brand.name} collects, why we collect it, and what we do with it.`}
      sections={sections}
    />
  );
}
