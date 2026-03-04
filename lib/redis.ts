import { Redis } from "@upstash/redis";
import { nanoid } from "nanoid";
import { PASTE_TTL_SECONDS, ID_LENGTH } from "./constants";

const redis = Redis.fromEnv();

export async function createPaste(content: string): Promise<string> {
  const id = nanoid(ID_LENGTH);
  await redis.set(`paste:${id}`, content, { ex: PASTE_TTL_SECONDS });
  return id;
}

export async function getPaste(id: string): Promise<string | null> {
  return redis.get<string>(`paste:${id}`);
}
