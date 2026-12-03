// The one place the app shell touches the router. Each devfab starter has its own copy of
// this file (React Router here, wouter or Next.js elsewhere); everything in
// components/layout imports from it, so the shell is the same code in every starter.
import { Link as RouterLink, useLocation } from "react-router";
import type { ComponentProps } from "react";

export function Link({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  return <RouterLink to={href} {...props} />;
}

export function usePathname(): string {
  return useLocation().pathname;
}
