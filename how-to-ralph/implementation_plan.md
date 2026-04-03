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
**Status:** ⏳ PENDING
- [ ] Navigation par catégorie (tabs)
- [ ] Tableau éditable avec colonnes : Catégorie, Sous-catégorie, Donnée, Unité, Facteur d'émission, Ventilation, Incertitude, Résultat tCO2e
- [ ] Input numérique pour la colonne Donnée
- [ ] Dropdown filtré par catégorie pour la colonne Unité
- [ ] Dropdown recherchable pour Facteur d'émission (affiche nom, valeur, unité, localisation, arborescence)
- [ ] Dropdown pour Ventilation (alimenté depuis les settings)
- [ ] Dropdown pour Incertitude (0-10%, 10-30%, 30-50%, 50-70%, 70-90%, 90-100%)
- [ ] Calcul automatique : donnée × facteur d'émission = tCO2e
- [ ] Résumé en haut : total tCO2e + répartition par scope

**Notes:**

---

## Phase 5: Actions sur les Lignes
**Status:** ⏳ PENDING
- [ ] Bouton ajouter une ligne (avec catégorie par défaut selon la section)
- [ ] Bouton dupliquer une ligne
- [ ] Bouton supprimer une ligne
- [ ] Lignes avec champs manquants autorisées (skipped dans le calcul)

**Notes:**

---

## Phase 6: Boutons Placeholder (Import / Export)
**Status:** ⏳ PENDING
- [ ] Bouton "Importer template" → toast succès + remplissage des tableaux avec données mockées
- [ ] Bouton "Exporter BEGES" → toast "Export en cours..."
- [ ] Bouton "Exporter tableau" → toast "Export en cours..."

**Notes:**

---

## Phase 7: Page Paramètres Entreprise
**Status:** ⏳ PENDING
- [ ] Interface pour ajouter/supprimer des labels de ventilation
- [ ] Persistance en mémoire (state global)
- [ ] Labels disponibles dans les dropdowns de ventilation des tableaux

**Notes:**

---

## Phase 8: Page Résultats
**Status:** ⏳ PENDING
- [ ] Vue synthétique : total par scope (1, 2, 3) et par catégorie
- [ ] Bar chart de répartition des émissions (librairie légère : recharts)
- [ ] Boutons d'export placeholder (toast)

**Notes:**

---

## Phase 9: Polish & Cohérence
**Status:** ⏳ PENDING
- [ ] Vérifier la navigation entre toutes les pages
- [ ] Responsive basique (desktop first, mais pas cassé sur tablette)
- [ ] États vides (pas de données) avec messages placeholder
- [ ] Cohérence visuelle sur toutes les pages

**Notes:**
