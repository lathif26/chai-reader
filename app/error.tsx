"use client";

export default function ErrorPage({
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  return (
    <main className="routeState" role="alert">
      <span>Something went wrong</span>
      <h1>We couldn’t open this shelf.</h1>
      <p>Your place is safe. Try loading the page again.</p>
      <div><button type="button" onClick={reset}>Try again</button><a href="/">Return to Browse</a></div>
    </main>
  );
}
