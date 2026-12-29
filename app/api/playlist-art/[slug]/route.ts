import { readFile } from "node:fs/promises";
import path from "node:path";

type Params = { params: Promise<{ slug: string }> };

const SLUG = /^[a-z0-9-]+$/;

export async function GET(_request: Request, { params }: Params) {
  const { slug } = await params;
  if (!SLUG.test(slug)) {
    return new Response("Not found", { status: 404 });
  }

  const file = path.join(process.cwd(), "public", "playlists", `${slug}.jpg`);
  try {
    const data = await readFile(file);
    return new Response(data, {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=3600, must-revalidate",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
