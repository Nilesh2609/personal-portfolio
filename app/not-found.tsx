import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-terminal text-sm opacity-70">404</p>
      <h1 className="text-2xl font-medium">nothing built here yet</h1>
      <Link href="/" className="font-terminal text-warm-accent hover:underline">
        {"< back home"}
      </Link>
    </main>
  );
}
