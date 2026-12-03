import { Outlet } from "react-router";
import { SidebarLayout } from "~/components/layout/sidebar-layout";
import { devOnly } from "~/examples/dev-only";
import { businessNav, sampleUser } from "~/examples/routes";

export const loader = devOnly;

// The business-app example pages share one sidebar layout. A signed-in app passes its real
// user and sign-out handler the same way.
export default function BusinessExampleLayout() {
  return (
    <SidebarLayout groups={businessNav} user={sampleUser}>
      <Outlet />
    </SidebarLayout>
  );
}
