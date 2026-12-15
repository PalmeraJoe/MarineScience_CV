import { NextResponse } from "next/server";
import { loadThesisFigure } from "@/lib/tfm2-thesis/loadThesis";
import type { ThesisFigureSlug } from "@/lib/tfm2-thesis/config";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;

  try {
    const buffer = loadThesisFigure(slug as ThesisFigureSlug);
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400, immutable",
        "X-Thesis-Readonly": "true",
      },
    });
  } catch {
    return NextResponse.json({ error: "Figure not found" }, { status: 404 });
  }
}
