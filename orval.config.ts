import { defineConfig } from "orval";

export default defineConfig({
  petstore: {
    output: {
      // client: "fetch",
      client: "react-query",
      httpClient: "axios",
      target: "./src/client.ts",
      schemas: "./src/model",
      baseUrl: "https://petstore3.swagger.io/api/v3",
      override: {
        query: {
          useSuspenseQuery: true,
        },
      },
    },
    input: {
      target: "./openapi.json",
    },
  },
});
