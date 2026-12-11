import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { getCurrentAdmin } from "@/lib/auth";

/**
 * Detekuje skutočný formát obrázka výlučne podľa binárnych magic bytes,
 * nikdy nedôveruje MIME typu ani príponám z názvu súboru od klienta.
 */
function detectImageExtension(buf: Buffer): "jpg" | "png" | "webp" | "gif" | null {
  if (buf.length < 12) return null;

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "jpg";
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "png";
  }
  // GIF: GIF87a or GIF89a
  const header6 = buf.subarray(0, 6).toString("ascii");
  if (header6 === "GIF87a" || header6 === "GIF89a") {
    return "gif";
  }
  // WebP: RIFF....WEBP
  const riff = buf.subarray(0, 4).toString("ascii");
  const webp = buf.subarray(8, 12).toString("ascii");
  if (riff === "RIFF" && webp === "WEBP") {
    return "webp";
  }

  return null;
}

export async function POST(request: NextRequest) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Neautorizovaný prístup." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "Neboli vybrané žiadne súbory." }, { status: 400 });
    }

    if (file.size === 0 || file.size > 6 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Obrázok musí mať veľkosť medzi 1 B a 6 MB." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const verifiedExt = detectImageExtension(buffer);
    if (!verifiedExt) {
      return NextResponse.json(
        {
          error:
            "Súbor neprešiel overením obsahu — povolené sú len skutočné obrázky JPG, PNG, WebP alebo GIF.",
        },
        { status: 400 }
      );
    }

    // Bezpečný názov a prípona výlučne z overených magic bytes (nikdy z file.name!)
    const filename = `product-${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${verifiedExt}`;
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    fs.mkdirSync(uploadsDir, { recursive: true });
    fs.writeFileSync(path.join(uploadsDir, filename), buffer);

    return NextResponse.json({ url: `/uploads/${filename}` }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/upload error:", err);
    return NextResponse.json(
      { error: "Nepodarilo sa nahrať obrázok." },
      { status: 500 }
    );
  }
}
