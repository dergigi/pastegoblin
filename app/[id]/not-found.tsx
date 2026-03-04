export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-mono text-2xl font-bold tracking-tight">gone</h1>
      <p className="text-sm text-zinc-400">
        This paste has expired or never existed.
      </p>
      <a
        href="/"
        className="mt-2 font-mono text-sm text-emerald-400 transition-colors hover:text-emerald-300"
      >
        create a new paste
      </a>
    </main>
  );
}
