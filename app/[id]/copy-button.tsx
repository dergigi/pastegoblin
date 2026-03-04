"use client";

import { useState } from "react";

export default function CopyButton({ content }: { content: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleCopy}
      className="font-mono text-xs text-zinc-400 transition-colors hover:text-emerald-400"
    >
      {copied ? "copied!" : "copy"}
    </button>
  );
}
