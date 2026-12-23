import { SERVICES } from "@/lib/site";

export default function ServicesGrid({ headingLevel = "h3" }) {
  const Heading = headingLevel;
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICES.map((service) => (
        <div
          key={service.title}
          className="rounded-lg border border-black/5 bg-white p-5 dark:border-white/10 dark:bg-white/5"
        >
          <Heading className="text-base font-semibold text-gray-900 dark:text-slate-100">
            {service.title}
          </Heading>
          <p className="mt-2 text-sm text-gray-600 dark:text-slate-300">{service.body}</p>
        </div>
      ))}
    </div>
  );
}
