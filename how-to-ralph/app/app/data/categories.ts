import type { Category } from "./types";

export const categories: Category[] = [
  { id: "energie_fixe", name: "Énergie fixe", scope: 1 },
  { id: "energie_mobile", name: "Énergie mobile", scope: 1 },
  { id: "transport_marchandises", name: "Transport de marchandises", scope: 3 },
  { id: "transport_personnes", name: "Transport de personnes", scope: 3 },
  { id: "achats_biens", name: "Achats de biens", scope: 3 },
  { id: "achats_services", name: "Achats de services", scope: 3 },
  { id: "dechets", name: "Déchets", scope: 3 },
  { id: "immobilisations", name: "Immobilisations", scope: 3 },
  { id: "autres", name: "Autres", scope: 3 },
];
