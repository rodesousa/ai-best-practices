import { useState, useMemo } from "react";
import { useParams, Link } from "react-router";
import { useStore, calcResult, newLineId } from "~/store";
import { categories } from "~/data/categories";
import { emissionFactors } from "~/data/emission-factors";
import { allUnits, unitsByCategory } from "~/data/units";
import { assessments } from "~/data/assessments";
import type { CategoryId, Uncertainty, ActivityLine } from "~/data/types";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "~/components/ui/tabs";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "~/components/ui/table";
import { Input } from "~/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "~/components/ui/select";
import { Badge } from "~/components/ui/badge";
import { Popover, PopoverTrigger, PopoverContent } from "~/components/ui/popover";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandItem,
} from "~/components/ui/command";
import { CheckIcon, ChevronsUpDownIcon, UploadIcon, DownloadIcon } from "lucide-react";
import { toast } from "sonner";

const uncertaintyOptions: Uncertainty[] = [
  "0-10%",
  "10-30%",
  "30-50%",
  "50-70%",
  "70-90%",
  "90-100%",
];

function formatNumber(n: number | null): string {
  if (n == null) return "—";
  if (n >= 1000) return n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
  return n.toLocaleString("fr-FR", { maximumFractionDigits: 4 });
}

export default function Bilan() {
  const { id } = useParams();
  const assessment = assessments.find((a) => a.id === id);
  const lines = useStore((s) => s.lines);
  const ventilations = useStore((s) => s.ventilations);
  const updateLine = useStore((s) => s.updateLine);
  const removeLine = useStore((s) => s.removeLine);
  const addLine = useStore((s) => s.addLine);
  const duplicateLine = useStore((s) => s.duplicateLine);

  const setLines = useStore((s) => s.setLines);

  const [activeTab, setActiveTab] = useState<string>(categories[0].id);

  const handleImport = () => {
    const importedLines: ActivityLine[] = [
      { id: newLineId(), assessmentId: id!, categoryId: "energie_fixe", subcategory: "Gaz naturel bureaux", data: 55000, unitId: "kWh", emissionFactorId: "ef_gaz_nat", ventilation: "Site Paris", uncertainty: "10-30%", resultTco2e: null },
      { id: newLineId(), assessmentId: id!, categoryId: "energie_fixe", subcategory: "Électricité", data: 98000, unitId: "kWh", emissionFactorId: "ef_elec_fr", ventilation: "Site Paris", uncertainty: "0-10%", resultTco2e: null },
      { id: newLineId(), assessmentId: id!, categoryId: "energie_mobile", subcategory: "Flotte diesel", data: 12000, unitId: "litre", emissionFactorId: "ef_diesel", ventilation: "", uncertainty: "10-30%", resultTco2e: null },
      { id: newLineId(), assessmentId: id!, categoryId: "transport_personnes", subcategory: "Déplacements avion", data: 18000, unitId: "passagerkm", emissionFactorId: "ef_avion_court", ventilation: "BU Marketing", uncertainty: "30-50%", resultTco2e: null },
      { id: newLineId(), assessmentId: id!, categoryId: "achats_biens", subcategory: "Papier bureau", data: 500, unitId: "kg", emissionFactorId: "ef_papier", ventilation: "", uncertainty: "10-30%", resultTco2e: null },
      { id: newLineId(), assessmentId: id!, categoryId: "achats_services", subcategory: "Nettoyage locaux", data: 45000, unitId: "euro", emissionFactorId: "ef_nettoyage", ventilation: "Site Lyon", uncertainty: "30-50%", resultTco2e: null },
      { id: newLineId(), assessmentId: id!, categoryId: "dechets", subcategory: "Déchets ménagers", data: 3200, unitId: "kg", emissionFactorId: "ef_dechets_enf", ventilation: "", uncertainty: "50-70%", resultTco2e: null },
      { id: newLineId(), assessmentId: id!, categoryId: "immobilisations", subcategory: "Bureaux siège", data: 1200, unitId: "m2", emissionFactorId: "ef_batiment", ventilation: "Site Paris", uncertainty: "30-50%", resultTco2e: null },
    ];
    // Keep lines from other assessments, replace lines for this assessment
    const otherLines = lines.filter((l) => l.assessmentId !== id);
    setLines([...otherLines, ...importedLines]);
    toast.success("Template importé avec succès", {
      description: `${importedLines.length} lignes importées pour ${assessment?.clientName}.`,
    });
  };

  const handleExportBeges = () => {
    toast.info("Export en cours...", {
      description: "Le rapport BEGES sera téléchargé sous peu.",
    });
  };

  const handleExportTableau = () => {
    toast.info("Export en cours...", {
      description: "Le tableau sera exporté au format Excel.",
    });
  };

  const assessmentLines = useMemo(
    () => lines.filter((l) => l.assessmentId === id),
    [lines, id]
  );

  // Scope summary
  const scopeTotals = useMemo(() => {
    const totals: Record<number, number> = { 1: 0, 3: 0 };
    for (const line of assessmentLines) {
      const ef = emissionFactors.find((f) => f.id === line.emissionFactorId);
      const result = calcResult(line.data, ef?.value ?? null);
      if (result != null) {
        const cat = categories.find((c) => c.id === line.categoryId);
        if (cat) {
          // result is in kgCO2e, convert to tCO2e
          totals[cat.scope] = (totals[cat.scope] || 0) + result / 1000;
        }
      }
    }
    return totals;
  }, [assessmentLines]);

  const totalTco2e = scopeTotals[1] + scopeTotals[3];

  if (!assessment) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">Bilan introuvable.</p>
        <Link to="/" className="text-primary underline text-sm mt-2 inline-block">
          Retour à la liste
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            to="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            &larr; Bilans
          </Link>
          <h2 className="text-2xl font-bold mt-1">
            Bilan — {assessment.clientName}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleImport}
            className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
          >
            <UploadIcon className="size-4" />
            Importer template
          </button>
          <button
            onClick={handleExportBeges}
            className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
          >
            <DownloadIcon className="size-4" />
            Exporter BEGES
          </button>
          <button
            onClick={handleExportTableau}
            className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
          >
            <DownloadIcon className="size-4" />
            Exporter tableau
          </button>
        </div>
      </div>

      {/* Scope summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ScopeCard label="Total" value={totalTco2e} />
        <ScopeCard label="Scope 1" value={scopeTotals[1]} />
        <ScopeCard label="Scope 3" value={scopeTotals[3]} />
      </div>

      {/* Category tabs + table */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList variant="line" className="flex-wrap">
          {categories.map((cat) => (
            <TabsTrigger key={cat.id} value={cat.id}>
              {cat.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent key={cat.id} value={cat.id}>
            <CategoryTable
              categoryId={cat.id}
              assessmentId={id!}
              lines={assessmentLines.filter((l) => l.categoryId === cat.id)}
              ventilations={ventilations}
              updateLine={updateLine}
              removeLine={removeLine}
              addLine={addLine}
              duplicateLine={duplicateLine}
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}

function ScopeCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="text-xl font-semibold mt-1">
        {formatNumber(value)} <span className="text-sm font-normal text-muted-foreground">tCO2e</span>
      </p>
    </div>
  );
}

function CategoryTable({
  categoryId,
  assessmentId,
  lines,
  ventilations,
  updateLine,
  removeLine,
  addLine,
  duplicateLine,
}: {
  categoryId: CategoryId;
  assessmentId: string;
  lines: ActivityLine[];
  ventilations: string[];
  updateLine: (id: string, updates: Partial<ActivityLine>) => void;
  removeLine: (id: string) => void;
  addLine: (line: ActivityLine) => void;
  duplicateLine: (id: string) => void;
}) {
  const categoryUnits = unitsByCategory[categoryId];
  const units = allUnits.filter((u) => categoryUnits.includes(u.id));
  const factors = emissionFactors.filter((ef) => ef.category === categoryId);

  const handleAddLine = () => {
    addLine({
      id: newLineId(),
      assessmentId,
      categoryId,
      subcategory: "",
      data: null,
      unitId: units[0]?.id ?? "",
      emissionFactorId: "",
      ventilation: "",
      uncertainty: "",
      resultTco2e: null,
    });
  };

  return (
    <div className="space-y-3 mt-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="min-w-[140px]">Sous-catégorie</TableHead>
            <TableHead className="min-w-[100px]">Donnée</TableHead>
            <TableHead className="min-w-[90px]">Unité</TableHead>
            <TableHead className="min-w-[200px]">Facteur d&apos;émission</TableHead>
            <TableHead className="min-w-[120px]">Ventilation</TableHead>
            <TableHead className="min-w-[100px]">Incertitude</TableHead>
            <TableHead className="min-w-[100px] text-right">tCO2e</TableHead>
            <TableHead className="w-[80px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {lines.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                Aucune ligne. Cliquez sur &quot;Ajouter une ligne&quot; pour commencer.
              </TableCell>
            </TableRow>
          ) : (
            lines.map((line) => (
              <ActivityLineRow
                key={line.id}
                line={line}
                units={units}
                factors={factors}
                ventilations={ventilations}
                updateLine={updateLine}
                removeLine={removeLine}
                duplicateLine={duplicateLine}
              />
            ))
          )}
        </TableBody>
      </Table>

      <button
        onClick={handleAddLine}
        className="text-sm text-primary hover:underline cursor-pointer"
      >
        + Ajouter une ligne
      </button>
    </div>
  );
}

function EmissionFactorCombobox({
  value,
  factors,
  onChange,
}: {
  value: string;
  factors: { id: string; name: string; value: number; unit: string; location: string; arborescence: string }[];
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = factors.find((f) => f.id === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className="flex h-7 w-48 items-center justify-between rounded-md border border-input bg-background px-2 text-xs hover:bg-accent hover:text-accent-foreground cursor-pointer"
      >
        <span className="truncate">
          {selected ? selected.name : <span className="text-muted-foreground">Sélectionner FE</span>}
        </span>
        <ChevronsUpDownIcon className="ml-1 size-3 shrink-0 opacity-50" />
      </PopoverTrigger>
      <PopoverContent className="w-72 p-0" align="start">
        <Command>
          <CommandInput placeholder="Rechercher un facteur..." />
          <CommandList>
            <CommandEmpty>Aucun facteur trouvé.</CommandEmpty>
            {factors.map((f) => (
              <CommandItem
                key={f.id}
                value={`${f.name} ${f.value} ${f.unit} ${f.location} ${f.arborescence}`}
                onSelect={() => {
                  onChange(f.id === value ? "" : f.id);
                  setOpen(false);
                }}
                data-checked={f.id === value}
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm">{f.name}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {f.value} {f.unit} · {f.location}
                  </span>
                  <span className="text-[10px] text-muted-foreground/60">
                    {f.arborescence}
                  </span>
                </div>
                {f.id === value && <CheckIcon className="ml-auto size-3" />}
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function ActivityLineRow({
  line,
  units,
  factors,
  ventilations,
  updateLine,
  removeLine,
  duplicateLine,
}: {
  line: ActivityLine;
  units: { id: string; label: string }[];
  factors: { id: string; name: string; value: number; unit: string; location: string; arborescence: string }[];
  ventilations: string[];
  updateLine: (id: string, updates: Partial<ActivityLine>) => void;
  removeLine: (id: string) => void;
  duplicateLine: (id: string) => void;
}) {
  const ef = factors.find((f) => f.id === line.emissionFactorId);
  const result = calcResult(line.data, ef?.value ?? null);
  const resultTco2e = result != null ? result / 1000 : null;

  return (
    <TableRow>
      {/* Sous-catégorie */}
      <TableCell>
        <Input
          value={line.subcategory}
          onChange={(e) => updateLine(line.id, { subcategory: e.target.value })}
          placeholder="Sous-catégorie"
          className="h-7 text-sm"
        />
      </TableCell>

      {/* Donnée */}
      <TableCell>
        <Input
          type="number"
          value={line.data ?? ""}
          onChange={(e) =>
            updateLine(line.id, {
              data: e.target.value === "" ? null : Number(e.target.value),
            })
          }
          placeholder="0"
          className="h-7 text-sm w-24"
        />
      </TableCell>

      {/* Unité */}
      <TableCell>
        <Select value={line.unitId} onValueChange={(val) => updateLine(line.id, { unitId: val ?? "" })}>
          <SelectTrigger size="sm" className="w-24 text-xs">
            <SelectValue placeholder="Unité" />
          </SelectTrigger>
          <SelectContent>
            {units.map((u) => (
              <SelectItem key={u.id} value={u.id}>
                {u.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TableCell>

      {/* Facteur d'émission */}
      <TableCell>
        <EmissionFactorCombobox
          value={line.emissionFactorId}
          factors={factors}
          onChange={(val) => updateLine(line.id, { emissionFactorId: val })}
        />
      </TableCell>

      {/* Ventilation */}
      <TableCell>
        <Select
          value={line.ventilation}
          onValueChange={(val) => updateLine(line.id, { ventilation: val ?? "" })}
        >
          <SelectTrigger size="sm" className="w-28 text-xs">
            <SelectValue placeholder="—" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">—</SelectItem>
            {ventilations.map((v) => (
              <SelectItem key={v} value={v}>
                {v}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TableCell>

      {/* Incertitude */}
      <TableCell>
        <Select
          value={line.uncertainty}
          onValueChange={(val) =>
            updateLine(line.id, { uncertainty: (val ?? "") as Uncertainty | "" })
          }
        >
          <SelectTrigger size="sm" className="w-24 text-xs">
            <SelectValue placeholder="—" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">—</SelectItem>
            {uncertaintyOptions.map((u) => (
              <SelectItem key={u} value={u}>
                {u}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TableCell>

      {/* Résultat tCO2e */}
      <TableCell className="text-right font-mono text-sm">
        {resultTco2e != null ? (
          <Badge variant="secondary">{formatNumber(resultTco2e)}</Badge>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </TableCell>

      {/* Actions */}
      <TableCell>
        <div className="flex gap-1">
          <button
            onClick={() => duplicateLine(line.id)}
            className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
            title="Dupliquer"
          >
            ⧉
          </button>
          <button
            onClick={() => removeLine(line.id)}
            className="text-xs text-destructive hover:text-destructive/80 cursor-pointer"
            title="Supprimer"
          >
            ✕
          </button>
        </div>
      </TableCell>
    </TableRow>
  );
}
