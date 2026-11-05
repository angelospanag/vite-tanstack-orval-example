# vite-tanstack-orval-example

An example of integrating [Vite](https://vitejs.dev) with:

- [Tanstack Router](https://tanstack.com/router/latest) for client-side routing
- [Tanstack Query](https://tanstack.com/query/latest) for querying
- [Orval](https://orval.dev) for generating a TypeScript client using
  the [Petstore API v3](https://petstore3.swagger.io)

## Development

Requires [mise](https://mise.jdx.dev), which installs the pinned Bun.

```sh
mise install          # pinned tools
mise run install      # dependencies
mise run dev          # Vite dev server
mise run build        # type-check and production build
mise run lint         # ESLint
mise run fmt          # Prettier
mise run generate     # regenerate the API client with Orval
```
