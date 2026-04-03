import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
  layout("routes/layout.tsx", [
    index("routes/home.tsx"),
    route("bilan/:id", "routes/bilan.tsx"),
    route("bilan/:id/resultats", "routes/resultats.tsx"),
    route("settings", "routes/settings.tsx"),
  ]),
] satisfies RouteConfig;
