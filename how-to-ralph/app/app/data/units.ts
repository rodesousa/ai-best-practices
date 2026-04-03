import type { CategoryId, Unit } from "./types";

export const allUnits: Unit[] = [
  { id: "kWh", label: "kWh" },
  { id: "m2", label: "m\u00B2" },
  { id: "m3", label: "m\u00B3" },
  { id: "litre", label: "litre" },
  { id: "tonne", label: "tonne" },
  { id: "kg", label: "kg" },
  { id: "euro", label: "\u20AC" },
  { id: "keuro", label: "k\u20AC" },
  { id: "joule", label: "J" },
  { id: "nombre", label: "nombre" },
  { id: "km", label: "km" },
  { id: "tkm", label: "t.km" },
  { id: "passagerkm", label: "passager.km" },
  { id: "tco2e", label: "tCO2e" },
  { id: "kgco2e", label: "kgCO2e" },
];

export const unitsByCategory: Record<CategoryId, string[]> = {
  energie_fixe: ["kWh", "m3", "litre", "tonne", "kg", "euro", "keuro", "joule"],
  energie_mobile: ["litre", "kWh", "km", "euro", "keuro"],
  transport_marchandises: ["tkm", "km", "tonne", "euro", "keuro"],
  transport_personnes: ["passagerkm", "km", "nombre", "euro", "keuro"],
  achats_biens: ["tonne", "kg", "euro", "keuro", "nombre"],
  achats_services: ["euro", "keuro", "nombre"],
  dechets: ["tonne", "kg", "nombre"],
  immobilisations: ["euro", "keuro", "m2", "nombre"],
  autres: ["euro", "keuro", "tonne", "kg", "kWh", "nombre", "tco2e", "kgco2e"],
};
