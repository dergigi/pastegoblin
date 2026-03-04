import { notFound } from "next/navigation";
import { getPaste } from "@/lib/redis";
import CopyButton from "./copy-button";

export default async function PastePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const content = await getPaste(id);

  if (content === null) {
    notFound();
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-4 py-12">
      <div className="flex items-center justify-between">
        <a href="/" className="font-mono text-2xl font-bold tracking-tight hover:text-emerald-400 transition-colors">
          pastegoblin
        </a>
        <span className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">
          expires in 21 min
        </span>
      </div>

      <div className="relative rounded-lg border border-zinc-700 bg-zinc-900">
        <div className="flex items-center justify-between border-b border-zinc-700 px-4 py-2">
          <span className="font-mono text-xs text-zinc-500">{id}</span>
          <CopyButton content={content} />
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-sm text-zinc-100 whitespace-pre-wrap break-words">
          {content}
        </pre>
      </div>
    </main>
  );
}
