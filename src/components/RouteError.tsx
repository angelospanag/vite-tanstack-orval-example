import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { type ErrorComponentProps, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";

/** Shown in place of a route whose loader or component threw, e.g. a failed API call. */
export function RouteError({ error }: ErrorComponentProps) {
  const router = useRouter();
  const queryErrorResetBoundary = useQueryErrorResetBoundary();

  // Let the failed queries run again when the route is retried.
  useEffect(() => {
    queryErrorResetBoundary.reset();
  }, [queryErrorResetBoundary]);

  // The generated client throws an Error with the response's HTTP status and often no message.
  const status = (error as { status?: number }).status;
  const message =
    (error instanceof Error && error.message) ||
    (status
      ? `The Petstore API responded with HTTP ${status}.`
      : String(error));

  return (
    <div className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100">
      <p className="font-medium">Something went wrong.</p>
      <p className="mt-1 text-sm opacity-80">{message}</p>
      <button
        type="button"
        onClick={() => router.invalidate()}
        className="mt-3 rounded-md bg-red-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-800"
      >
        Try again
      </button>
    </div>
  );
}
