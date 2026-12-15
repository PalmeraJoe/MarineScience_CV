import { unstable_cache } from "next/cache";
import { NextResponse } from "next/server";
import { loadTFMData } from "@/lib/tfm/loadTFMData";

const getCachedTFMData = unstable_cache(
  async () => loadTFMData(),
  ["tfm-chart-data"],
  { revalidate: 86400, tags: ["tfm-data"] }
);

export async function GET() {
  const data = await getCachedTFMData();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
