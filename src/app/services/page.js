import Link from "next/link";
import ServicesGrid from "@/components/ServicesGrid";

export const metadata = {
  title: "Advertising, video and voice studio services in Hyderabad",
  description:
    "Ad campaigns, video production, a voice recording studio for ads, Reels and AI videos from Amaravati Communications in Ameerpet, Hyderabad, serving Telangana and Andhra Pradesh.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-slate-100">Services</h1>
      <p className="mb-8 max-w-3xl text-lg text-gray-600 dark:text-slate-300">
        From the first idea to the finished ad, Amaravati Communications handles campaigns,
        video, voice and social content from our studios in Ameerpet, Hyderabad.
      </p>

      <ServicesGrid headingLevel="h2" />

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/request"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Start an Ad Request
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-900 hover:bg-gray-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
        >
          Talk to us
        </Link>
      </div>
    </div>
  );
}
