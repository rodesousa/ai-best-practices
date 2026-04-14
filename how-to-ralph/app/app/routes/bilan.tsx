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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "~/components/ui/dialog";
import { Button } from "~/components/ui/button";
import { CheckIcon, ChevronsUpDownIcon, UploadIcon, DownloadIcon, FileSpreadsheetIcon, CheckCircle2Icon } from "lucide-react";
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
  const addVentilation = useStore((s) => s.addVentilation);

  const [activeTab, setActiveTab] = useState<string>(categories[0].id);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importFileUploaded, setImportFileUploaded] = useState(false);

  // Mock imported lines based on the real CSV data collection template structure
  const mockImportedLines: ActivityLine[] = useMemo(() => [
    // 1.1 Énergie Source Fixe - Électricité
    { id: newLineId(), assessmentId: id!, categoryId: "energie_fixe", subcategory: "Électricité", data: 87500, unitId: "kWh", emissionFactorId: "ef_elec_fr", ventilation: "Site Paris", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "energie_fixe", subcategory: "Électricité", data: 42000, unitId: "kWh", emissionFactorId: "ef_elec_fr", ventilation: "Site Lyon", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "energie_fixe", subcategory: "Électricité", data: 15300, unitId: "kWh", emissionFactorId: "ef_elec_fr", ventilation: "Site Marseille", uncertainty: "", resultTco2e: null },
    // 1.1 Énergie Source Fixe - Gaz
    { id: newLineId(), assessmentId: id!, categoryId: "energie_fixe", subcategory: "Gaz", data: 63000, unitId: "kWh", emissionFactorId: "ef_gaz_nat", ventilation: "Site Paris", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "energie_fixe", subcategory: "Gaz", data: 28000, unitId: "kWh", emissionFactorId: "ef_gaz_nat", ventilation: "Site Lyon", uncertainty: "", resultTco2e: null },
    // 1.1 Énergie Source Fixe - Fluide frigorigène
    { id: newLineId(), assessmentId: id!, categoryId: "energie_fixe", subcategory: "Fluide frigorigène", data: 12, unitId: "kg", emissionFactorId: "", ventilation: "Site Paris", uncertainty: "", resultTco2e: null },
    // 1.2 Énergie Source Mobile
    { id: newLineId(), assessmentId: id!, categoryId: "energie_mobile", subcategory: "Berline diesel", data: 35000, unitId: "km", emissionFactorId: "ef_diesel", ventilation: "", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "energie_mobile", subcategory: "Citadine essence", data: 18500, unitId: "km", emissionFactorId: "ef_essence", ventilation: "", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "energie_mobile", subcategory: "SUV diesel", data: 22000, unitId: "km", emissionFactorId: "ef_diesel", ventilation: "", uncertainty: "", resultTco2e: null },
    // 2.1 Parc Immobilier
    { id: newLineId(), assessmentId: id!, categoryId: "immobilisations", subcategory: "Bâtiment bureaux Paris", data: 2500, unitId: "m2", emissionFactorId: "ef_batiment", ventilation: "Site Paris", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "immobilisations", subcategory: "Bâtiment bureaux Lyon", data: 800, unitId: "m2", emissionFactorId: "ef_batiment", ventilation: "Site Lyon", uncertainty: "", resultTco2e: null },
    // 2.3 Parc Informatique
    { id: newLineId(), assessmentId: id!, categoryId: "achats_biens", subcategory: "Ordinateur portable", data: 25, unitId: "nombre", emissionFactorId: "ef_ordinateur", ventilation: "", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "achats_biens", subcategory: "Smartphone", data: 40, unitId: "nombre", emissionFactorId: "ef_smartphone", ventilation: "", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "achats_biens", subcategory: "Écran", data: 15, unitId: "nombre", emissionFactorId: "", ventilation: "", uncertainty: "", resultTco2e: null },
    // 3.1 Matériel de bureau
    { id: newLineId(), assessmentId: id!, categoryId: "achats_biens", subcategory: "Papier", data: 350, unitId: "kg", emissionFactorId: "ef_papier", ventilation: "", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "achats_biens", subcategory: "Carton", data: 120, unitId: "kg", emissionFactorId: "", ventilation: "", uncertainty: "", resultTco2e: null },
    // 3.2 Prestations de services
    { id: newLineId(), assessmentId: id!, categoryId: "achats_services", subcategory: "Hébergement et restauration", data: 85, unitId: "keuro", emissionFactorId: "", ventilation: "", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "achats_services", subcategory: "Assurance, conseil, honoraires", data: 320, unitId: "keuro", emissionFactorId: "ef_conseil", ventilation: "", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "achats_services", subcategory: "Nettoyage des bâtiments", data: 45, unitId: "keuro", emissionFactorId: "ef_nettoyage", ventilation: "", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "achats_services", subcategory: "Télécommunications", data: 28, unitId: "keuro", emissionFactorId: "ef_telecom", ventilation: "", uncertainty: "", resultTco2e: null },
    // 4.1 Eaux usées
    { id: newLineId(), assessmentId: id!, categoryId: "dechets", subcategory: "Eaux usées", data: 450, unitId: "tonne", emissionFactorId: "", ventilation: "Site Paris", uncertainty: "", resultTco2e: null },
    // 4.2 Déchets triés
    { id: newLineId(), assessmentId: id!, categoryId: "dechets", subcategory: "Carton/papier recyclé", data: 1800, unitId: "kg", emissionFactorId: "ef_dechets_recycl", ventilation: "", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "dechets", subcategory: "Plastique", data: 350, unitId: "kg", emissionFactorId: "ef_dechets_recycl", ventilation: "", uncertainty: "", resultTco2e: null },
    { id: newLineId(), assessmentId: id!, categoryId: "dechets", subcategory: "DEEE", data: 120, unitId: "kg", emissionFactorId: "ef_dechets_recycl", ventilation: "", uncertainty: "", resultTco2e: null },
    // 4.3 Déchets non triés
    { id: newLineId(), assessmentId: id!, categoryId: "dechets", subcategory: "Ordures ménagères", data: 2200, unitId: "kg", emissionFactorId: "ef_dechets_enf", ventilation: "", uncertainty: "", resultTco2e: null },
  ], [id]);

  const handleImportConfirm = () => {
    // Add new ventilations from imported sites
    const importedSites = [...new Set(mockImportedLines.map(l => l.ventilation).filter(Boolean))];
    for (const site of importedSites) {
      addVentilation(site);
    }
    // ADD lines (don't replace)
    for (const line of mockImportedLines) {
      addLine(line);
    }
    setImportModalOpen(false);
    setImportFileUploaded(false);
    toast.success("Template importé avec succès", {
      description: `${mockImportedLines.length} lignes ajoutées pour ${assessment?.clientName}.`,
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
            onClick={() => { setImportModalOpen(true); setImportFileUploaded(false); }}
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
        <TabsList variant="line" className="flex-wrap h-auto gap-2">
          {categories.map((cat) => (
            <TabsTrigger
              key={cat.id}
              value={cat.id}
              className="text-base px-4 py-2 hover:bg-accent/60 hover:text-foreground"
            >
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

      {/* Import Modal */}
      <Dialog open={importModalOpen} onOpenChange={setImportModalOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Importer un template de collecte</DialogTitle>
            <DialogDescription>
              Importez un fichier Excel (.xlsx) de collecte de données pour pré-remplir les tableaux.
            </DialogDescription>
          </DialogHeader>

          {!importFileUploaded ? (
            <div
              onClick={() => setImportFileUploaded(true)}
              className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 hover:bg-accent/50 transition-colors"
            >
              <UploadIcon className="size-8 mx-auto text-muted-foreground mb-3" />
              <p className="text-sm font-medium">Cliquez ou glissez-déposez un fichier</p>
              <p className="text-xs text-muted-foreground mt-1">Formats acceptés : .xlsx, .xls, .csv</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* File uploaded indicator */}
              <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-3">
                <FileSpreadsheetIcon className="size-8 text-green-600 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">Collecte_données_{assessment.clientName}_2025.xlsx</p>
                  <p className="text-xs text-muted-foreground">148 Ko</p>
                </div>
                <CheckCircle2Icon className="size-5 text-green-600 shrink-0" />
              </div>

              {/* Preview */}
              <div>
                <p className="text-sm font-medium mb-2">{mockImportedLines.length} lignes détectées — Aperçu :</p>
                <div className="rounded-md border overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs py-1.5">Catégorie</TableHead>
                        <TableHead className="text-xs py-1.5">Sous-catégorie</TableHead>
                        <TableHead className="text-xs py-1.5 text-right">Donnée</TableHead>
                        <TableHead className="text-xs py-1.5">Unité</TableHead>
                        <TableHead className="text-xs py-1.5">Site</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockImportedLines.slice(0, 10).map((line, i) => {
                        const cat = categories.find(c => c.id === line.categoryId);
                        const unit = allUnits.find(u => u.id === line.unitId);
                        return (
                          <TableRow key={i}>
                            <TableCell className="text-xs py-1.5">{cat?.name ?? line.categoryId}</TableCell>
                            <TableCell className="text-xs py-1.5">{line.subcategory}</TableCell>
                            <TableCell className="text-xs py-1.5 text-right font-mono">{line.data?.toLocaleString("fr-FR") ?? "—"}</TableCell>
                            <TableCell className="text-xs py-1.5">{unit?.label ?? line.unitId}</TableCell>
                            <TableCell className="text-xs py-1.5">{line.ventilation || "—"}</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                  {mockImportedLines.length > 10 && (
                    <div className="px-3 py-1.5 bg-muted/30 text-xs text-muted-foreground border-t">
                      … et {mockImportedLines.length - 10} lignes supplémentaires
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>
              Annuler
            </DialogClose>
            <Button onClick={handleImportConfirm} disabled={!importFileUploaded}>
              Importer {importFileUploaded ? `${mockImportedLines.length} lignes` : ""}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ScopeCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 transition-all hover:border-primary/50 hover:shadow-md hover:-translate-y-0.5 cursor-default">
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
