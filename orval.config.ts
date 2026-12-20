import { defineConfig } from "orval";

export default defineConfig({
  petstore: {
    input: { target: "./openapi.json" },
    output: {
      target: "src/api/petstore.ts",
      schemas: "src/api/model",
      client: "react-query",
      httpClient: "fetch",
      clean: true,
      // The spec's server is relative (/api/v3); call the public Petstore directly.
      baseUrl: "https://petstore3.swagger.io/api/v3",
      override: {
        // Return the response body and throw on non-2xx, so TanStack Query gets the data
        // itself and failed requests become query errors.
        fetch: {
          includeHttpResponseReturnType: false,
          forceSuccessResponse: true,
        },
        query: {
          // queryOptions factories for route loaders (queryClient.ensureQueryData) and
          // useSuspenseQuery in components.
          useSuspenseQuery: true,
          signal: true,
        },
      },
    },
  },
});
