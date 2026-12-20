import type { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
  createRootRouteWithContext,
  Link,
  Outlet,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

// Every loader gets the QueryClient from the router context, to prefetch its queries.
export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    component: RootLayout,
    notFoundComponent: () => (
      <p className="text-zinc-500">There is nothing at this address.</p>
    ),
  },
);

const navLink =
  "rounded-md px-3 py-1.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800";
const activeNavLink =
  "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white";

function RootLayout() {
  return (
    <>
      <header className="border-b border-zinc-200 dark:border-zinc-800">
        <nav className="mx-auto flex max-w-4xl items-center gap-1 px-4 py-3">
          <span className="mr-4 font-semibold">🐾 Pet Store</span>
          <Link
            to="/"
            className={navLink}
            activeProps={{ className: activeNavLink }}
            activeOptions={{ exact: true, includeSearch: false }}
          >
            Pets
          </Link>
          <Link
            to="/about"
            className={navLink}
            activeProps={{ className: activeNavLink }}
          >
            About
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-6">
        <Outlet />
      </main>
      {/* Both devtools render nothing in production builds. */}
      <TanStackRouterDevtools position="bottom-right" />
      <ReactQueryDevtools buttonPosition="bottom-left" />
    </>
  );
}
