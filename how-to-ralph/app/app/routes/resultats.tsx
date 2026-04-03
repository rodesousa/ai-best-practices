import { useMemo } from "react";
import { useParams, Link } from "react-router";
import { useStore, calcResult } from "~/store";
import { categories } from "~/data/categories";
import { emissionFactors } from "~/data/emission-factors";
import { assessments } from "~/data/assessments";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { DownloadIcon } from "lucide-react";
import { toast } from "sonner";

function formatNumber(n: number): string {
  if (n >= 1000) return n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
  return n.toLocaleString("fr-FR", { maximumFractionDigits: 4 });
}

const COLORS = [
  "var(--color-chart-1, #2563eb)",
  "var(--color-chart-2, #16a34a)",
  "var(--color-chart-3, #ea580c)",
  "var(--color-chart-4, #9333ea)",
  "var(--color-chart-5, #0891b2)",
  "var(--color-chart-6, #e11d48)",
  "var(--color-chart-7, #ca8a04)",
  "var(--color-chart-8, #4f46e5)",
  "var(--color-chart-9, #059669)",
];

export default function Resultats() {
  const { id } = useParams();
  const assessment = assessments.find((a) => a.id === id);
  const lines = useStore((s) => s.lines);

  const assessmentLines = useMemo(
    () => lines.filter((l) => l.assessmentId === id),
    [lines, id]
  );

  // Compute totals per scope
  const scopeTotals = useMemo(() => {
    const totals: Record<number, number> = { 1: 0, 3: 0 };
    for (const line of assessmentLines) {
      const ef = emissionFactors.find((f) => f.id === line.emissionFactorId);
      const result = calcResult(line.data, ef?.value ?? null);
      if (result != null) {
        const cat = categories.find((c) => c.id === line.categoryId);
        if (cat) {
          totals[cat.scope] = (totals[cat.scope] || 0) + result / 1000;
        }
      }
    }
    return totals;
  }, [assessmentLines]);

  const totalTco2e = scopeTotals[1] + scopeTotals[3];

  // Compute totals per category
  const categoryData = useMemo(() => {
    const totals: Record<string, number> = {};
    for (const line of assessmentLines) {
      const ef = emissionFactors.find((f) => f.id === line.emissionFactorId);
      const result = calcResult(line.data, ef?.value ?? null);
      if (result != null) {
        totals[line.categoryId] = (totals[line.categoryId] || 0) + result / 1000;
      }
    }
    return categories
      .map((cat) => ({
        name: cat.name,
        scope: cat.scope,
        tCO2e: Math.round((totals[cat.id] || 0) * 1000) / 1000,
      }))
      .filter((d) => d.tCO2e > 0);
  }, [assessmentLines]);

  const handleExport = () => {
    toast.info("Export en cours...", {
      description: "Le rapport BEGES sera téléchargé sous peu.",
    });
  };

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
      <div className="flex items-center justify-between">
        <div>
          <Link
            to={`/bilan/${id}`}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            &larr; Retour au bilan
          </Link>
          <h2 className="text-2xl font-bold mt-1">
            Résultats — {assessment.clientName}
          </h2>
        </div>
        <button
          onClick={handleExport}
          className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
        >
          <DownloadIcon className="size-4" />
          Exporter BEGES
        </button>
      </div>

      {/* Scope summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Total</p>
          <p className="text-xl font-semibold mt-1">
            {formatNumber(totalTco2e)}{" "}
            <span className="text-sm font-normal text-muted-foreground">tCO2e</span>
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Scope 1</p>
          <p className="text-xl font-semibold mt-1">
            {formatNumber(scopeTotals[1])}{" "}
            <span className="text-sm font-normal text-muted-foreground">tCO2e</span>
          </p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Scope 3</p>
          <p className="text-xl font-semibold mt-1">
            {formatNumber(scopeTotals[3])}{" "}
            <span className="text-sm font-normal text-muted-foreground">tCO2e</span>
          </p>
        </div>
      </div>

      {/* Bar chart */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="text-lg font-semibold mb-4">Répartition des émissions par catégorie</h3>
        {categoryData.length === 0 ? (
          <p className="text-muted-foreground text-center py-12">
            Aucune donnée à afficher. Ajoutez des lignes dans le bilan.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={categoryData}
              margin={{ top: 5, right: 30, left: 20, bottom: 80 }}
            >
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis
                dataKey="name"
                angle={-35}
                textAnchor="end"
                interval={0}
                tick={{ fontSize: 12 }}
                height={80}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                label={{
                  value: "tCO2e",
                  angle: -90,
                  position: "insideLeft",
                  style: { fontSize: 12 },
                }}
              />
              <Tooltip
                formatter={(value) => [
                  `${formatNumber(Number(value))} tCO2e`,
                  "Émissions",
                ]}
                labelStyle={{ fontWeight: 600 }}
              />
              <Bar dataKey="tCO2e" radius={[4, 4, 0, 0]}>
                {categoryData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Detail table */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="text-lg font-semibold mb-4">Détail par catégorie</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 font-medium">Catégorie</th>
              <th className="text-center py-2 font-medium">Scope</th>
              <th className="text-right py-2 font-medium">tCO2e</th>
              <th className="text-right py-2 font-medium">% du total</th>
            </tr>
          </thead>
          <tbody>
            {categoryData.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center text-muted-foreground py-8">
                  Aucune donnée.
                </td>
              </tr>
            ) : (
              categoryData.map((row, i) => (
                <tr key={row.name} className="border-b border-border/50">
                  <td className="py-2 flex items-center gap-2">
                    <span
                      className="inline-block w-3 h-3 rounded-sm"
                      style={{ backgroundColor: COLORS[i % COLORS.length] }}
                    />
                    {row.name}
                  </td>
                  <td className="text-center py-2">{row.scope}</td>
                  <td className="text-right py-2 font-mono">
                    {formatNumber(row.tCO2e)}
                  </td>
                  <td className="text-right py-2 font-mono">
                    {totalTco2e > 0
                      ? ((row.tCO2e / totalTco2e) * 100).toFixed(1)
                      : "0"}
                    %
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {categoryData.length > 0 && (
            <tfoot>
              <tr className="border-t border-border font-semibold">
                <td className="py-2">Total</td>
                <td />
                <td className="text-right py-2 font-mono">
                  {formatNumber(totalTco2e)}
                </td>
                <td className="text-right py-2 font-mono">100%</td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}
