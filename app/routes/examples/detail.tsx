import { devOnly } from "~/examples/dev-only";
import DetailExample from "~/examples/DetailExample";
import type { Route } from "./+types/detail";

export const loader = devOnly;

export default function Detail({ params }: Route.ComponentProps) {
  return <DetailExample id={params.id} />;
}
