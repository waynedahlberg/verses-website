import { cacheLife } from "next/cache";
import { join } from "node:path";
import { loadPosts, type Post } from "./blog";

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("max");

  return loadPosts(join(process.cwd(), "content", "blog"));
}
