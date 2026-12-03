import { NextRequest, NextResponse } from "next/server";
import { getCategories, getProducts } from "@/lib/catalog";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || undefined;
    const search = searchParams.get("search") || undefined;
    const sort = searchParams.get("sort") || undefined;
    const featured = searchParams.get("featured") === "1";

    const [products, categories] = await Promise.all([
      getProducts({ categorySlug: category, search, sort, featuredOnly: featured }),
      getCategories(),
    ]);

    return NextResponse.json({ products, categories });
  } catch (err) {
    console.error("GET /api/products error:", err);
    return NextResponse.json(
      { error: "Nepodarilo sa načítať katalóg čokolád." },
      { status: 500 }
    );
  }
}
