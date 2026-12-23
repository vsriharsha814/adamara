import Link from "next/link";
import ClientsList from "@/components/ClientsList";
import { EXPERIENCE_LINE } from "@/lib/site";

export const metadata = {
  title: "About us | Advertising agency in Ameerpet, Hyderabad",
  description: `Amaravati Communications, earlier Sudharma Advertising, has ${EXPERIENCE_LINE} in advertising and works with brands and institutions across Telangana and Andhra Pradesh.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-slate-100">About us</h1>

      <div className="space-y-4 text-lg leading-8 text-gray-700 dark:text-slate-300">
        <p>
          Amaravati Communications Pvt. Ltd. is an advertising agency based in Ameerpet,
          Hyderabad. Our chairman, Hareesh Babu Vallabhaneni, has worked in advertising for {EXPERIENCE_LINE}, earlier
          under the name Sudharma Advertising.
        </p>
        {/*
          Optional, pending the family's OK: a line on earlier work at Eenadu.
          <p>Before starting the agency, our chairman worked in advertising at Eenadu.</p>
        */}
        <p>
          We work mostly across Telangana and Andhra Pradesh, and run ads for clients across
          India. Alongside campaigns, we run our own video studio and a voice recording studio
          built for advertisements, and we make Reels, promotional videos and AI videos.
        </p>
      </div>

      <h2 className="mt-10 mb-4 text-xl font-semibold text-gray-900 dark:text-slate-100">
        Clients we work with
      </h2>
      <ClientsList />

      <div className="mt-10">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Contact us
        </Link>
      </div>
    </div>
  );
}
