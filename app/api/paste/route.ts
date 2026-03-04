import { NextResponse } from "next/server";
import { createPaste } from "@/lib/redis";
import { MAX_PASTE_SIZE } from "@/lib/constants";

export async function POST(request: Request) {
  const { content } = await request.json();

  if (!content || typeof content !== "string" || content.trim().length === 0) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }

  if (content.length > MAX_PASTE_SIZE) {
    return NextResponse.json(
      { error: `Content exceeds maximum size of ${MAX_PASTE_SIZE} characters` },
      { status: 400 },
    );
  }

  const id = await createPaste(content);
  return NextResponse.json({ id }, { status: 201 });
}
