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

export default function Home() {
  return (
    <div className="p-4 md:p-6">
      <h2 className="text-2xl font-bold mb-6">Bilans Carbone</h2>
      <div className="grid gap-3">
        {assessments.map((a) => {
          const status = statusConfig[a.status];
          return (
            <Link
              key={a.id}
              to={`/bilan/${a.id}`}
              className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-accent transition-colors"
            >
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
