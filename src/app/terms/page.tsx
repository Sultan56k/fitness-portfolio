import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/layout/LegalPage";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  // Bare — the root layout's title template appends the brand name.
  title: "Terms of Service",
  description: `The terms that apply when you use ${siteConfig.brand.name} coaching services.`,
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

const sections: LegalSection[] = [
  {
    heading: "Acceptance of Terms",
    body: [
      `By using this website or paying for any ${siteConfig.brand.name} coaching, diet plan, training course, or consultation, you agree to these terms. If you do not agree, please do not use the website or our services.`,
    ],
  },
  {
    heading: "Our Services",
    body: [
      "We provide online fitness coaching, personalised diet plans, strength training courses, and one-to-one consultations. Services are delivered online — by video call, WhatsApp, email, and digital documents — unless we agree otherwise in writing. What each plan includes is described on its pricing card and detail page at the time you buy it.",
    ],
  },
  {
    heading: "Health Disclaimer",
    body: [
      "Our coaching, training programmes, and nutrition guidance are provided for general fitness purposes only. They are not medical advice, diagnosis, or treatment, and they are not a substitute for care from a doctor or other qualified healthcare professional.",
      "Consult a doctor before starting any new exercise or nutrition programme, particularly if you are pregnant, have a medical condition, take medication, or are recovering from an injury. You take part at your own risk, and you are responsible for stopping any activity that causes pain, dizziness, or discomfort and seeking medical advice.",
    ],
  },
  {
    heading: "Eligibility",
    body: [
      "Our services are intended for adults aged 18 and over. Clients aged 16 or 17 may enrol only with the consent of a parent or guardian.",
    ],
  },
  {
    heading: "No Guarantee of Results",
    body: [
      "Results vary from person to person and depend on factors including your starting point, genetics, consistency, sleep, stress, and how closely you follow the plan. Any results, timelines, or testimonials shown on this site are examples of what some clients have achieved, not a promise of what you will achieve.",
    ],
  },
  {
    heading: "Prices and Payment",
    body: [
      "All prices are listed in Pakistani rupees (PKR). Payment is made in advance, by bank transfer or an accepted mobile payment method, and your plan or session is confirmed once payment is received.",
      "Plans are a one-time fee for a fixed period. They are not subscriptions and never renew or charge you automatically. If you want to continue after your plan ends, you can choose to buy a new one. We may change our prices at any time, but a change never affects a plan you have already paid for.",
    ],
  },
  {
    heading: "Refunds",
    body: [
      "Because every plan is built around you, our refund policy depends on whether work on your plan has started:",
    ],
    bullets: [
      "Diet plans and training courses: if you cancel before your plan has been delivered to you, you will receive a full refund.",
      "Consultation sessions: if you cancel at least 24 hours before your session, you will receive a full refund or can move it to another time.",
      "Once your plan has been delivered or your session has taken place, payments are non-refundable.",
      "Approved refunds are paid back to the original payment method within 7 working days.",
    ],
  },
  {
    heading: "Bookings, Rescheduling, and Missed Sessions",
    body: [
      "Consultations are booked through Calendly and held online by video call. To reschedule at no charge, give at least 24 hours notice. Sessions missed without notice, or cancelled with less than 24 hours notice, are counted as delivered. If we ever need to reschedule a session, we will offer you a new time or a full refund for that session.",
    ],
  },
  {
    heading: "Your Responsibilities",
    body: ["To get the most from coaching and to keep you safe, you agree to:"],
    bullets: [
      "Give accurate information about your health, injuries, and medical history",
      "Tell us promptly if your health changes or you start new medication",
      "Follow the guidance provided, and ask whenever something is unclear",
      "Use correct form and train within your own limits",
      "Keep the plans and materials you receive for your own personal use",
    ],
  },
  {
    heading: "Intellectual Property",
    body: [
      "All diet plans, training programmes, videos, articles, and other materials we create remain our property. You may use them for your own personal use, but you may not copy, resell, republish, or share them with others without our written permission.",
    ],
  },
  {
    heading: "Limitation of Liability",
    body: [
      "To the fullest extent permitted by law, we are not liable for any injury, illness, loss, or damage arising from your use of this website or our services, or from following any programme or guidance we provide. Where our liability cannot be excluded, it is limited to the amount you paid for the service concerned.",
    ],
  },
  {
    heading: "Governing Law",
    body: [
      "These terms are governed by the laws of Pakistan, and any dispute will be handled by the courts of Pakistan. Before taking any formal step, please contact us first — most concerns can be resolved with a conversation.",
    ],
  },
  {
    heading: "Changes to These Terms",
    body: [
      "We may update these terms from time to time. The date at the top of this page shows the most recent revision. The terms in place when you paid for a plan continue to apply to that plan.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={`These terms govern your use of the ${siteConfig.brand.name} website and coaching services.`}
      sections={sections}
    />
  );
}
