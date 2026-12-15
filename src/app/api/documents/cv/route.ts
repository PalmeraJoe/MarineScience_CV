import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

const CV_FILENAME = "Raul_Acuna_CV.pdf";

export async function GET() {
  const pdfPath = path.join(process.cwd(), "CV", CV_FILENAME);

  if (!fs.existsSync(pdfPath)) {
    return NextResponse.json({ error: "CV no encontrado" }, { status: 404 });
  }

  const buffer = fs.readFileSync(pdfPath);

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${CV_FILENAME}"`,
      "Cache-Control": "private, max-age=3600",
    },
  });
}
