# vite-tanstack-orval-example

A small client for the public [Swagger Petstore](https://petstore3.swagger.io), showing how a modern React SPA fits together:

- [Vite](https://vite.dev) 8 and [TypeScript](https://www.typescriptlang.org) 7
- [TanStack Router](https://tanstack.com/router) for type-safe, file-based routing, with automatic code splitting
- [TanStack Query](https://tanstack.com/query) for fetching and caching
- [Orval](https://orval.dev) to generate a typed `fetch` client and TanStack Query helpers from the Petstore OpenAPI spec
- [Tailwind CSS](https://tailwindcss.com) 4
- [Bun](https://bun.com) 1.5 as package manager, linter, formatter and type checker

![Pets by status](images/screenshot.png)

## How it works

Each route's **loader** prefetches its data with `queryClient.ensureQueryData`, using the query options Orval generated, and the **component** reads the same query with `useSuspenseQuery`. The data is cached before the route renders, so components have no loading states, and because links preload on hover, a page is usually ready before it is clicked.

- `/` lists pets by status. The status is a typed, validated search param (`?status=sold`) that the loader depends on.
- `/pets/$petId` shows one pet. The ID is parsed into a number, and a 404 from the API becomes the route's not-found page.
- `/about` describes the stack.

## Development

Requires [mise](https://mise.jdx.dev), which installs the pinned Bun.

```sh
mise install        # pinned tools
mise run install    # dependencies
mise run dev        # Vite dev server on http://localhost:5173
```

| Command              | Description                                                 |
| -------------------- | ----------------------------------------------------------- |
| `mise run build`     | Build for production into `dist/`                           |
| `mise run preview`   | Serve the production build                                  |
| `mise run lint`      | Lint with `bun lint` and check formatting                   |
| `mise run fmt`       | Format with `bun fmt`                                       |
| `mise run typecheck` | Type check with `bun check`                                 |
| `mise run vuln`      | Audit dependencies with `bun audit`                         |
| `mise run check`     | Lint, type check and audit; run before pushing              |
| `mise run generate`  | Regenerate the API client in `src/api/` from `openapi.json` |
| `mise run deps`      | Update dependencies                                         |

`src/api/` and `src/routeTree.gen.ts` are generated; see [AGENTS.md](AGENTS.md).
