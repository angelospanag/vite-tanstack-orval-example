import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getGetPetByIdSuspenseQueryOptions } from "../../api/petstore";
import { StatusBadge } from "../../components/StatusBadge";

export const Route = createFileRoute("/pets/$petId")({
  // Path params are strings in the URL and a number in the app.
  params: {
    parse: ({ petId }) => {
      const id = Number(petId);
      if (!Number.isSafeInteger(id)) throw notFound();
      return { petId: id };
    },
    stringify: ({ petId }) => ({ petId: String(petId) }),
  },
  loader: async ({ context: { queryClient }, params: { petId } }) => {
    try {
      return await queryClient.ensureQueryData(
        getGetPetByIdSuspenseQueryOptions(petId),
      );
    } catch (error) {
      // The generated client throws an Error carrying the HTTP status.
      if ((error as { status?: number }).status === 404) throw notFound();
      throw error;
    }
  },
  notFoundComponent: PetNotFound,
  component: PetDetails,
});

function PetNotFound() {
  const { petId } = Route.useParams();
  return (
    <p className="text-zinc-500">
      There is no pet #{petId}.{" "}
      <Link to="/" className="underline underline-offset-2">
        Back to the pets
      </Link>
    </p>
  );
}

function PetDetails() {
  const { petId } = Route.useParams();
  const { data: pet } = useSuspenseQuery(
    getGetPetByIdSuspenseQueryOptions(petId),
  );

  return (
    <article>
      <Link
        to="/"
        search={{ status: pet.status ?? "available" }}
        className="text-sm text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
      >
        ← Back to {pet.status ?? "available"} pets
      </Link>
      <div className="mt-4 flex items-center gap-3">
        <h1 className="text-2xl font-semibold">{pet.name}</h1>
        <StatusBadge status={pet.status} />
      </div>
      <dl className="mt-6 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 text-sm">
        <dt className="text-zinc-500">ID</dt>
        <dd>{pet.id}</dd>
        <dt className="text-zinc-500">Category</dt>
        <dd>{pet.category?.name ?? "—"}</dd>
        <dt className="text-zinc-500">Tags</dt>
        <dd className="flex flex-wrap gap-1">
          {pet.tags?.length
            ? pet.tags.map((tag, i) => (
                <span
                  key={tag.id ?? `tag-${i}`}
                  className="rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-800"
                >
                  {tag.name}
                </span>
              ))
            : "—"}
        </dd>
      </dl>
    </article>
  );
}
