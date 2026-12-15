import { NextResponse } from "next/server";
import {
  getThesisSectionMeta,
  loadThesisSection,
} from "@/lib/tfm2-thesis/loadThesis";
import type { ThesisSectionId } from "@/lib/tfm2-thesis/config";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const section = (searchParams.get("section") ?? "full") as ThesisSectionId;

  try {
    if (searchParams.get("list") === "1") {
      return NextResponse.json({ sections: getThesisSectionMeta() });
    }

    const payload = loadThesisSection(section);
    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, max-age=3600",
        "X-Thesis-Readonly": "true",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Read failed";
    return NextResponse.json({ error: message }, { status: 404 });
  }
}
