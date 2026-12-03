// The shape of GET /api/health (app/routes/api.health.ts).
export type Health = { status: string };

async function toJson<T>(res: Response): Promise<T> {
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return (await res.json()) as T;
}

// Typed API client. Server routes live in app/routes (resource routes with a loader or
// action); keep their response types here so a contract change surfaces as a type error.
export const api = {
  health: () => fetch("/api/health").then((r) => toJson<Health>(r)),
};
