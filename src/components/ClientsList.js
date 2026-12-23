import { CLIENTS } from "@/lib/site";

export default function ClientsList() {
  return (
    <ul className="flex flex-wrap gap-3">
      {CLIENTS.map((client) => (
        <li
          key={client}
          className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-gray-800 dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
        >
          {client}
        </li>
      ))}
    </ul>
  );
}
