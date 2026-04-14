# Implementation Plan

## Phase 1: Project Setup & Routing
**Status:** ✅ DONE
- [x] Init projet React + React Router v7 (Vite)
- [x] Installer Tailwind CSS + shadcn/ui
- [x] Configurer les routes : `/` (liste bilans), `/bilan/:id` (bilan principal), `/bilan/:id/resultats` (résultats), `/settings` (paramètres)
- [x] Créer le layout principal (sidebar navigation + header)

**Notes:** Used `create-react-router` scaffold (includes Tailwind v4 out of the box). shadcn/ui initialized with default config. Layout has sidebar with nav links. All 4 route stubs created.

---

## Phase 2: Données Mockées
**Status:** ✅ DONE
- [x] Créer le fichier de mock des bilans (5 clients : Hectare, NEO2, Aurys, Altavia, Irbis)
- [x] Créer le fichier de mock des catégories BEGES (Énergie fixe, Énergie mobile, Transport marchandises, Transport personnes, Achats biens, Achats services, Déchets, Immobilisations, Autres)
- [x] Créer le fichier de mock des facteurs d'émission (~20-30 FE par catégorie avec nom, valeur, unité, localisation, arborescence)
- [x] Créer le fichier de mock des unités par catégorie
- [x] Créer le state management (React context ou zustand) pour stocker les données en mémoire (lignes, ventilations, settings)

**Notes:** Used zustand for state management (minimal boilerplate). Created 28 emission factors across all 9 BEGES categories. Mock data includes sample activity lines for Hectare and NEO2 assessments. Types defined in `app/data/types.ts`. Scope mapping simplified: scope 1 = énergie fixe/mobile, scope 3 = all others (scope 2 skipped for MVP simplicity).

---

## Phase 3: Page Liste des Bilans
**Status:** ✅ DONE
- [x] Afficher la liste des 5 bilans mockés (nom client, statut, date)
- [x] Navigation vers `/bilan/:id` au clic

**Notes:** List displays all 5 assessments as clickable cards with client name, formatted date (fr-FR locale), and colored status badge (Brouillon/En cours/Terminé). Each card links to `/bilan/:id`.

---

## Phase 4: Page Bilan — Tableaux Éditables
**Status:** ✅ DONE
- [x] Navigation par catégorie (tabs)
- [x] Tableau éditable avec colonnes : Catégorie, Sous-catégorie, Donnée, Unité, Facteur d'émission, Ventilation, Incertitude, Résultat tCO2e
- [x] Input numérique pour la colonne Donnée
- [x] Dropdown filtré par catégorie pour la colonne Unité
- [x] Dropdown recherchable pour Facteur d'émission (affiche nom, valeur, unité, localisation, arborescence)
- [x] Dropdown pour Ventilation (alimenté depuis les settings)
- [x] Dropdown pour Incertitude (0-10%, 10-30%, 30-50%, 50-70%, 70-90%, 90-100%)
- [x] Calcul automatique : donnée × facteur d'émission = tCO2e
- [x] Résumé en haut : total tCO2e + répartition par scope

**Notes:** Installed shadcn/ui tabs, table, input, select, badge, popover, command components. Built full bilan page with 9 category tabs, editable table per category, scope summary cards. FE dropdown is now a searchable combobox (Popover + Command/cmdk) — searches across name, value, unit, location, and arborescence. Also includes add/duplicate/delete line actions (Phase 5 partially done). Results in kgCO2e converted to tCO2e for display.

---

## Phase 5: Actions sur les Lignes
**Status:** ✅ DONE
- [x] Bouton ajouter une ligne (avec catégorie par défaut selon la section)
- [x] Bouton dupliquer une ligne
- [x] Bouton supprimer une ligne
- [x] Lignes avec champs manquants autorisées (skipped dans le calcul)

**Notes:** Implemented as part of Phase 4. Add line button at bottom of each category table. Duplicate/delete buttons per row. Lines with missing data or emission factor show "—" for result and are skipped in scope totals.

---

## Phase 6: Boutons Placeholder (Import / Export)
**Status:** ✅ DONE
- [x] Bouton "Importer template" → toast succès + remplissage des tableaux avec données mockées
- [x] Bouton "Exporter BEGES" → toast "Export en cours..."
- [x] Bouton "Exporter tableau" → toast "Export en cours..."

**Notes:** Installed `sonner` for toast notifications. Added `<Toaster>` to layout. Three buttons in bilan page header: "Importer template" replaces current assessment lines with 8 mock lines across categories and shows success toast; "Exporter BEGES" and "Exporter tableau" show info toast placeholders. Used lucide Upload/Download icons.

---

## Phase 7: Page Paramètres Entreprise
**Status:** ✅ DONE
- [x] Interface pour ajouter/supprimer des labels de ventilation
- [x] Persistance en mémoire (state global)
- [x] Labels disponibles dans les dropdowns de ventilation des tableaux

**Notes:** Settings page displays ventilation labels as removable badges. Form with text input + submit button to add new labels (duplicate prevention handled by store). Empty state message shown when no ventilations exist. Labels are already wired to bilan dropdowns via zustand store (addVentilation/removeVentilation actions existed from Phase 2).

---

## Phase 8: Page Résultats
**Status:** ✅ DONE
- [x] Vue synthétique : total par scope (1, 2, 3) et par catégorie
- [x] Bar chart de répartition des émissions (librairie légère : recharts)
- [x] Boutons d'export placeholder (toast)

**Notes:** Installed recharts. Results page shows 3 scope summary cards (Total, Scope 1, Scope 3), a colored bar chart of emissions by category with tooltip, and a detail table with category name, scope, tCO2e, and percentage. Empty states handled. Back link to bilan page. Export BEGES button with toast placeholder.

---

## Phase 9: Polish & Cohérence
**Status:** 🔄 IN_PROGRESS
- [ ] Vérifier la navigation entre toutes les pages
- [x] Responsive basique (desktop first, mais pas cassé sur tablette)
- [ ] États vides (pas de données) avec messages placeholder
- [ ] Cohérence visuelle sur toutes les pages

**Notes:** Responsive: added collapsible sidebar with hamburger menu on mobile (<768px), responsive grid columns for scope cards (1 col mobile → 3 cols sm+), flex-wrap on bilan header buttons, responsive padding (p-4 mobile → p-6 desktop). Tables keep horizontal scroll via overflow-x-auto.

---

## Phase 10: Modal d'import template
**Status:** ✅ DONE
- [x] Remplacer le toast d'import par une modal
- [x] Zone de drag & drop mockée (clic = upload simulé)
- [x] Affichage fichier "uploadé" avec nom + taille
- [x] Preview de 10 lignes sur les N importées (Catégorie, Sous-catégorie, Donnée, Unité, Site)
- [x] Bouton confirmer qui AJOUTE les lignes (pas de remplacement)
- [x] Sites du CSV ajoutés automatiquement comme ventilations

**Notes:** Modal built avec shadcn Dialog. 25 lignes mockées basées sur la structure du CSV de collecte réel (Énergie Source Fixe/Mobile, Parc Immobilier/Informatique, Matériel bureau, Prestations services, Eaux usées, Déchets triés/non triés). Les colonnes Site du CSV sont mappées vers ventilation, les colonnes Nom du référent et Commentaire sont ignorées.

---

## Phase 11: Hover sur les scope cards
**Status:** ✅ DONE
- [x] Ajouter un effet hover visuel sur les cards Total / Scope 1 / Scope 3 de la page bilan

**Notes:** Added transition + hover effects (border primary/50, shadow-md, slight -translate-y) on ScopeCard in bilan.tsx. Subtle lift + glow on hover.

---

## Phase 12: UI tweaks — tabs & cards bilans
**Status:** ✅ DONE
- [x] Agrandir les tabs de catégorie sur la page bilan (taille plus grosse) + ajouter un effet hover
- [x] Ajouter des couleurs sur chaque carte de la liste des bilans (page d'accueil `/`)

**Notes:** Bilan tabs: `text-base px-4 py-2` (bigger) + `hover:bg-accent/60` for hover feedback; TabsList switched to `h-auto gap-2` so wrapped tabs don't get cramped. Home cards: per-client color palette (emerald/sky/amber/fuchsia/indigo) via a thick colored left border + circular initial avatar on the left.
