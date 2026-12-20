import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: About,
});

const techniques = [
  [
    "Orval",
    "generates a typed fetch client, query keys and TanStack Query option factories from the Petstore OpenAPI spec.",
  ],
  [
    "TanStack Router",
    "file-based routes with typed links, path params and validated search params; each route's component is split into its own chunk automatically.",
  ],
  [
    "Loaders + TanStack Query",
    "route loaders prefetch with queryClient.ensureQueryData and components read the same query with useSuspenseQuery, so the data is ready before the route renders and links preload on hover.",
  ],
  ["Tailwind CSS", "styling, with dark mode following the system setting."],
] as const;

function About() {
  return (
    <article className="max-w-2xl">
      <h1 className="text-2xl font-semibold">About</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        A small client for the public{" "}
        <a
          href="https://petstore3.swagger.io"
          className="underline underline-offset-2"
        >
          Swagger Petstore
        </a>
        , showing how these fit together:
      </p>
      <ul className="mt-4 space-y-3">
        {techniques.map(([name, description]) => (
          <li key={name}>
            <span className="font-medium">{name}</span>{" "}
            <span className="text-zinc-600 dark:text-zinc-400">
              {description}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
