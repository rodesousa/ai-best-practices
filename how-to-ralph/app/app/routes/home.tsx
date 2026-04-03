import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Kiosk Carbon — Bilans" },
    { name: "description", content: "Gestion des bilans carbone" },
  ];
}

export default function Home() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Bilans Carbone</h2>
      <p className="text-muted-foreground">Liste des bilans à venir.</p>
    </div>
  );
}
