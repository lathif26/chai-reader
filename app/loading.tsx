export default function Loading() {
  return (
    <main className="routeState routeLoading" aria-busy="true" aria-label="Loading Chai Reader">
      <div className="loadingMark" aria-hidden="true" />
      <span>Preparing your next read…</span>
    </main>
  );
}
