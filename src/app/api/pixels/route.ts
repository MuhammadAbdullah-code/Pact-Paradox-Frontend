import { NextRequest, NextResponse } from "next/server";
import { readData, writeData } from "@/lib/data-store";

type PixelEntry = {
  pixel_id: string;
  enabled: boolean;
};

type PixelsData = {
  meta: PixelEntry;
};

const DEFAULT: PixelsData = {
  meta: {
    pixel_id: "",
    enabled: false,
  },
};

export async function GET() {
  const stored = await readData<Partial<PixelsData>>("pixels");

  // Env variables take priority over file-based storage (required for Vercel)
  const envPixelId = process.env.META_PIXEL_ID?.trim() ?? "";
  const envPixelEnabled = process.env.META_PIXEL_ENABLED === "true";

  const data: PixelsData = {
    meta: {
      pixel_id: envPixelId || stored.meta?.pixel_id || DEFAULT.meta.pixel_id,
      enabled: envPixelId ? envPixelEnabled : (stored.meta?.enabled ?? DEFAULT.meta.enabled),
    },
  };
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json() as Partial<PixelsData>;
    const current = await readData<Partial<PixelsData>>("pixels");

    const updated: PixelsData = {
      meta: {
        pixel_id: body.meta?.pixel_id ?? current.meta?.pixel_id ?? DEFAULT.meta.pixel_id,
        enabled: body.meta?.enabled ?? current.meta?.enabled ?? DEFAULT.meta.enabled,
      },
    };

    await writeData("pixels", updated);
    return NextResponse.json({ success: true, message: "Pixel settings saved." });
  } catch {
    return NextResponse.json(
      { detail: [{ loc: ["body"], msg: "Invalid request body.", type: "parse_error" }] },
      { status: 422 },
    );
  }
}
