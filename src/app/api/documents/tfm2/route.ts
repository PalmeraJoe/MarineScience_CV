import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  return NextResponse.redirect(
    new URL("/documents/tfm2-memoria.pdf", request.url)
  );
}
