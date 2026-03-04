"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MAX_PASTE_SIZE } from "@/lib/constants";

export default function Home() {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/paste", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Something went wrong");
        return;
      }

      const { id } = await res.json();
      router.push(`/${id}`);
    } catch {
      setError("Failed to create paste");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-6 px-4 py-12">
      <div>
        <h1 className="font-mono text-2xl font-bold tracking-tight">
          pastegoblin
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Pastes self-destruct after 21 minutes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="relative">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste something..."
            className="h-72 w-full resize-y rounded-lg border border-zinc-700 bg-zinc-900 p-4 font-mono text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            maxLength={MAX_PASTE_SIZE}
            required
          />
          <span className="absolute bottom-3 right-3 text-xs text-zinc-600">
            {content.length.toLocaleString()} / {MAX_PASTE_SIZE.toLocaleString()}
          </span>
        </div>

        {error && (
          <p className="text-sm text-red-400">{error}</p>
        )}

        <button
          type="submit"
          disabled={submitting || content.trim().length === 0}
          className="w-full rounded-lg bg-emerald-600 px-4 py-2.5 font-mono text-sm font-medium text-white transition-colors hover:bg-emerald-500 disabled:opacity-40 disabled:hover:bg-emerald-600 sm:w-auto"
        >
          {submitting ? "Creating..." : "Create paste"}
        </button>
      </form>
    </main>
  );
}
