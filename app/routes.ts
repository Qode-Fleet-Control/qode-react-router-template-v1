import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

// Routes. The first UI ticket replaces StartPage (routes/home.tsx) with the app's first
// screen and wraps the app's pages in ONE of the layouts in components/layout (see
// DESIGN.md §1), e.g. a layout route whose component renders <SidebarLayout><Outlet />.
export default [
  index("routes/home.tsx"),
  route("api/health", "routes/api.health.ts"),

  // Example pages (app/examples): development only. Every loader below answers 404 in a
  // production build (see app/examples/dev-only.ts). Keep them out of the app's navigation.
  route("examples", "routes/examples/layout.tsx", [
    index("routes/examples/index.tsx"),
    // The business-app pages share one sidebar layout; the others bring their own.
    layout("routes/examples/business.tsx", [
      route("dashboard", "routes/examples/dashboard.tsx"),
      route("list", "routes/examples/list.tsx"),
      route("list/:id", "routes/examples/detail.tsx"),
      route("form", "routes/examples/form.tsx"),
      route("settings", "routes/examples/settings.tsx"),
    ]),
    route("bookings", "routes/examples/bookings.tsx"),
    route("profile", "routes/examples/profile.tsx"),
    route("landing", "routes/examples/landing.tsx"),
    route("shop", "routes/examples/shop.tsx"),
    route("login", "routes/examples/login.tsx"),
  ]),
] satisfies RouteConfig;
