import { useParams } from "react-router";

export default function Resultats() {
  const { id } = useParams();
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Résultats — {id}</h2>
      <p className="text-muted-foreground">Graphiques et synthèse à venir.</p>
    </div>
  );
}
