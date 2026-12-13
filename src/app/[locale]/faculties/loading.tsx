export default function Loading() {
  return (
    <div aria-busy="true" className="mx-auto max-w-6xl px-4 py-12 motion-safe:animate-pulse">
      <div className="h-10 w-56 rounded bg-line" />
      <div className="mt-8 h-12 max-w-xl rounded-xl bg-line" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="h-44 rounded-2xl bg-line" />)}
      </div>
    </div>
  );
}
