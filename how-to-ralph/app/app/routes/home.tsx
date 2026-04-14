import { Link } from "react-router";
import { assessments } from "../data/assessments";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Kiosk Carbon — Bilans" },
    { name: "description", content: "Gestion des bilans carbone" },
  ];
}

const statusConfig = {
  brouillon: { label: "Brouillon", className: "bg-gray-100 text-gray-700" },
  en_cours: { label: "En cours", className: "bg-blue-100 text-blue-700" },
  termine: { label: "Terminé", className: "bg-green-100 text-green-700" },
} as const;

const clientColors: Record<string, { accent: string; bg: string; initial: string }> = {
  hectare: { accent: "border-l-emerald-500", bg: "bg-emerald-500", initial: "text-emerald-50" },
  neo2: { accent: "border-l-sky-500", bg: "bg-sky-500", initial: "text-sky-50" },
  aurys: { accent: "border-l-amber-500", bg: "bg-amber-500", initial: "text-amber-50" },
  altavia: { accent: "border-l-fuchsia-500", bg: "bg-fuchsia-500", initial: "text-fuchsia-50" },
  irbis: { accent: "border-l-indigo-500", bg: "bg-indigo-500", initial: "text-indigo-50" },
};

const defaultColor = { accent: "border-l-slate-400", bg: "bg-slate-400", initial: "text-slate-50" };

export default function Home() {
  return (
    <div className="p-4 md:p-6">
      <h2 className="text-2xl font-bold mb-6">Bilans Carbone</h2>
      <div className="grid gap-3">
        {assessments.map((a) => {
          const status = statusConfig[a.status];
          const color = clientColors[a.id] ?? defaultColor;
          return (
            <Link
              key={a.id}
              to={`/bilan/${a.id}`}
              className={`flex items-center justify-between rounded-lg border border-border border-l-4 ${color.accent} p-4 hover:bg-accent transition-colors`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full ${color.bg} ${color.initial} font-semibold text-sm`}
                >
                  {a.clientName.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-base">{a.clientName}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(a.date).toLocaleDateString("fr-FR", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${status.className}`}
              >
                {status.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
