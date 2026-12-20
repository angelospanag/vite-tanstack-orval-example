import { useSuspenseQuery } from "@tanstack/react-query";
import {
  createFileRoute,
  Link,
  type SearchSchemaInput,
} from "@tanstack/react-router";
import { FindPetsByStatusStatus } from "../api/model";
import { getFindPetsByStatusSuspenseQueryOptions } from "../api/petstore";
import { StatusBadge } from "../components/StatusBadge";

const statuses = Object.values(FindPetsByStatusStatus);

function isStatus(value: unknown): value is FindPetsByStatusStatus {
  return statuses.some((status) => status === value);
}

export const Route = createFileRoute("/")({
  // The status filter lives in the URL (?status=sold), typed and validated. Links may leave it
  // out (SearchSchemaInput types what they pass); the route always sees one.
  validateSearch: (
    search: { status?: FindPetsByStatusStatus } & SearchSchemaInput,
  ): { status: FindPetsByStatusStatus } => ({
    status: isStatus(search.status) ? search.status : "available",
  }),
  // Re-run the loader when the status changes.
  loaderDeps: ({ search: { status } }) => ({ status }),
  // Prefetch in the loader, so the data is cached before the component renders; with
  // preloading, often before the link is even clicked.
  loader: ({ context: { queryClient }, deps: { status } }) =>
    queryClient.ensureQueryData(
      getFindPetsByStatusSuspenseQueryOptions({ status }),
    ),
  component: Pets,
});

function Pets() {
  const { status } = Route.useSearch();
  const { data: pets } = useSuspenseQuery(
    getFindPetsByStatusSuspenseQueryOptions({ status }),
  );

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {statuses.map((s) => (
          <Link
            key={s}
            to="/"
            search={{ status: s }}
            className="rounded-full border border-zinc-300 px-3 py-1 text-sm capitalize hover:border-zinc-500 dark:border-zinc-700"
            activeProps={{
              className:
                "border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900",
            }}
            activeOptions={{ includeSearch: true }}
          >
            {s}
          </Link>
        ))}
        <span className="ml-auto text-sm text-zinc-500">
          {pets.length} {pets.length === 1 ? "pet" : "pets"}
        </span>
      </div>

      {pets.length === 0 ? (
        <p className="text-zinc-500">No {status} pets.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {pets.map((pet, i) => (
            <li key={pet.id ?? `pet-${i}`}>
              {pet.id === undefined ? (
                <span className="block rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
                  {pet.name}
                </span>
              ) : (
                <Link
                  to="/pets/$petId"
                  params={{ petId: pet.id }}
                  className="block rounded-lg border border-zinc-200 p-4 hover:border-zinc-400 hover:shadow-sm dark:border-zinc-800 dark:hover:border-zinc-600"
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="truncate font-medium">{pet.name}</span>
                    <StatusBadge status={pet.status} />
                  </span>
                  <span className="mt-1 block text-sm text-zinc-500">
                    {pet.category?.name ?? "Uncategorised"} · #{pet.id}
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
