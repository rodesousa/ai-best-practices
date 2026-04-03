import { create } from "zustand";
import type { ActivityLine, Uncertainty } from "./data/types";

type State = {
  lines: ActivityLine[];
  ventilations: string[];
};

type Actions = {
  addLine: (line: ActivityLine) => void;
  updateLine: (id: string, updates: Partial<ActivityLine>) => void;
  removeLine: (id: string) => void;
  duplicateLine: (id: string) => void;
  setLines: (lines: ActivityLine[]) => void;
  addVentilation: (label: string) => void;
  removeVentilation: (label: string) => void;
};

let lineCounter = 0;
export function newLineId() {
  return `line_${++lineCounter}`;
}

export function calcResult(
  data: number | null,
  emissionFactorValue: number | null
): number | null {
  if (data == null || emissionFactorValue == null) return null;
  return data * emissionFactorValue;
}

const defaultVentilations = ["Site Paris", "Site Lyon", "BU Digital", "BU Marketing"];

const defaultLines: ActivityLine[] = [
  {
    id: newLineId(),
    assessmentId: "hectare",
    categoryId: "energie_fixe",
    subcategory: "Chauffage bureaux",
    data: 45000,
    unitId: "kWh",
    emissionFactorId: "ef_gaz_nat",
    ventilation: "Site Paris",
    uncertainty: "10-30%",
    resultTco2e: null,
  },
  {
    id: newLineId(),
    assessmentId: "hectare",
    categoryId: "energie_fixe",
    subcategory: "Électricité",
    data: 120000,
    unitId: "kWh",
    emissionFactorId: "ef_elec_fr",
    ventilation: "Site Paris",
    uncertainty: "0-10%",
    resultTco2e: null,
  },
  {
    id: newLineId(),
    assessmentId: "hectare",
    categoryId: "energie_mobile",
    subcategory: "Flotte véhicules",
    data: 8500,
    unitId: "litre",
    emissionFactorId: "ef_diesel",
    ventilation: "",
    uncertainty: "10-30%",
    resultTco2e: null,
  },
  {
    id: newLineId(),
    assessmentId: "hectare",
    categoryId: "transport_personnes",
    subcategory: "Déplacements professionnels avion",
    data: 25000,
    unitId: "passagerkm",
    emissionFactorId: "ef_avion_court",
    ventilation: "BU Marketing",
    uncertainty: "30-50%",
    resultTco2e: null,
  },
  {
    id: newLineId(),
    assessmentId: "hectare",
    categoryId: "achats_biens",
    subcategory: "Matériel informatique",
    data: 15,
    unitId: "nombre",
    emissionFactorId: "ef_ordinateur",
    ventilation: "BU Digital",
    uncertainty: "10-30%",
    resultTco2e: null,
  },
  {
    id: newLineId(),
    assessmentId: "hectare",
    categoryId: "dechets",
    subcategory: "Déchets de bureau",
    data: 2500,
    unitId: "kg",
    emissionFactorId: "ef_dechets_recycl",
    ventilation: "",
    uncertainty: "50-70%",
    resultTco2e: null,
  },
  // NEO2 sample lines
  {
    id: newLineId(),
    assessmentId: "neo2",
    categoryId: "energie_fixe",
    subcategory: "Gaz bureaux",
    data: 30000,
    unitId: "kWh",
    emissionFactorId: "ef_gaz_nat",
    ventilation: "",
    uncertainty: "10-30%",
    resultTco2e: null,
  },
  {
    id: newLineId(),
    assessmentId: "neo2",
    categoryId: "achats_services",
    subcategory: "Prestataires conseil",
    data: 150000,
    unitId: "euro",
    emissionFactorId: "ef_conseil",
    ventilation: "",
    uncertainty: "30-50%",
    resultTco2e: null,
  },
];

export const useStore = create<State & Actions>((set, get) => ({
  lines: defaultLines,
  ventilations: defaultVentilations,

  addLine: (line) => set((s) => ({ lines: [...s.lines, line] })),

  updateLine: (id, updates) =>
    set((s) => ({
      lines: s.lines.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    })),

  removeLine: (id) =>
    set((s) => ({ lines: s.lines.filter((l) => l.id !== id) })),

  duplicateLine: (id) => {
    const line = get().lines.find((l) => l.id === id);
    if (!line) return;
    const newLine = { ...line, id: newLineId() };
    set((s) => {
      const idx = s.lines.findIndex((l) => l.id === id);
      const next = [...s.lines];
      next.splice(idx + 1, 0, newLine);
      return { lines: next };
    });
  },

  setLines: (lines) => set({ lines }),

  addVentilation: (label) =>
    set((s) =>
      s.ventilations.includes(label)
        ? s
        : { ventilations: [...s.ventilations, label] }
    ),

  removeVentilation: (label) =>
    set((s) => ({
      ventilations: s.ventilations.filter((v) => v !== label),
    })),
}));
