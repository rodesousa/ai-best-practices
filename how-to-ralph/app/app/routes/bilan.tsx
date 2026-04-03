import { useParams } from "react-router";

export default function Bilan() {
  const { id } = useParams();
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Bilan — {id}</h2>
      <p className="text-muted-foreground">Tableaux éditables à venir.</p>
    </div>
  );
}
