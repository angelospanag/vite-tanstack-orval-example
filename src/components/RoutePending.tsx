/** Shown while a route's loader runs, once it has taken longer than a moment. */
export function RoutePending() {
  return (
    <div
      role="status"
      className="flex items-center gap-2 text-sm text-zinc-500"
    >
      <span className="size-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-600" />
      Loading…
    </div>
  );
}
