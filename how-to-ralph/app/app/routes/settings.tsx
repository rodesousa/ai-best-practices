import { useState } from "react";
import { useStore } from "../store";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Plus, X } from "lucide-react";

export default function Settings() {
  const ventilations = useStore((s) => s.ventilations);
  const addVentilation = useStore((s) => s.addVentilation);
  const removeVentilation = useStore((s) => s.removeVentilation);
  const [newLabel, setNewLabel] = useState("");

  function handleAdd() {
    const trimmed = newLabel.trim();
    if (!trimmed) return;
    addVentilation(trimmed);
    setNewLabel("");
  }

  return (
    <div className="p-6 max-w-2xl">
      <h2 className="text-2xl font-bold mb-1">Paramètres Entreprise</h2>
      <p className="text-muted-foreground mb-6">
        Gérez les labels de ventilation utilisés dans les tableaux de bilan.
      </p>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Ventilations</h3>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAdd();
          }}
          className="flex gap-2"
        >
          <Input
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="Nouveau label (ex: Site Marseille)"
            className="max-w-xs"
          />
          <Button type="submit" size="sm" disabled={!newLabel.trim()}>
            <Plus className="h-4 w-4 mr-1" />
            Ajouter
          </Button>
        </form>

        {ventilations.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Aucune ventilation définie. Ajoutez un label ci-dessus.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {ventilations.map((v) => (
              <Badge
                key={v}
                variant="secondary"
                className="text-sm px-3 py-1.5 gap-1.5"
              >
                {v}
                <button
                  type="button"
                  onClick={() => removeVentilation(v)}
                  className="hover:text-destructive transition-colors"
                  aria-label={`Supprimer ${v}`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        <p className="text-xs text-muted-foreground">
          Ces labels apparaissent dans les dropdowns de ventilation des tableaux
          de bilan carbone.
        </p>
      </div>
    </div>
  );
}
