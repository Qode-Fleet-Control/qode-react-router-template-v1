import { Outlet } from "react-router";
import { devOnly } from "~/examples/dev-only";

export const loader = devOnly;

export default function ExamplesLayout() {
  return <Outlet />;
}
