import type { Health } from "~/lib/api";

// GET /api/health: the API check StartPage shows. A resource route (no component), so it
// answers JSON. Add more API endpoints the same way: app/routes/api.<name>.ts.
export function loader() {
  return Response.json({ status: "ok" } satisfies Health);
}
