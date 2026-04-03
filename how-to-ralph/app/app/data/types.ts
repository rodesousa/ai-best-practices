export type Assessment = {
  id: string;
  clientName: string;
  status: "brouillon" | "en_cours" | "termine";
  date: string;
};

export type CategoryId =
  | "energie_fixe"
  | "energie_mobile"
  | "transport_marchandises"
  | "transport_personnes"
  | "achats_biens"
  | "achats_services"
  | "dechets"
  | "immobilisations"
  | "autres";

export type Category = {
  id: CategoryId;
  name: string;
  scope: 1 | 2 | 3;
};

export type Unit = {
  id: string;
  label: string;
};

export type EmissionFactor = {
  id: string;
  name: string;
  value: number;
  unit: string;
  location: string;
  category: CategoryId;
  arborescence: string;
};

export type Uncertainty =
  | "0-10%"
  | "10-30%"
  | "30-50%"
  | "50-70%"
  | "70-90%"
  | "90-100%";

export type ActivityLine = {
  id: string;
  assessmentId: string;
  categoryId: CategoryId;
  subcategory: string;
  data: number | null;
  unitId: string;
  emissionFactorId: string;
  ventilation: string;
  uncertainty: Uncertainty | "";
  resultTco2e: number | null;
};
