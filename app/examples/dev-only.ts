// The loader of every /examples route. In a production build it answers 404, so the
// example pages are never reachable on a shipped app; in development it does nothing.
export function devOnly(): null {
  if (import.meta.env.PROD) throw new Response("Not Found", { status: 404 });
  return null;
}
