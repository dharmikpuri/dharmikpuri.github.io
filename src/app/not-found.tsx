import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell grid min-h-svh place-items-center text-center">
      <div>
        <p className="tag justify-center">Error 404</p>
        <h1 className="h-display mt-6 text-[clamp(5rem,20vw,12rem)]">
          4<span className="accent text-ember">0</span>4
        </h1>
        <p className="mt-4 text-lg text-graphite">This page doesn&apos;t exist — but the rest of the site does.</p>
        <Link href="/" className="btn btn-ink mt-10">
          Back to home
        </Link>
      </div>
    </main>
  );
}
