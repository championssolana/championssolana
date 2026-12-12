import { NextResponse } from "next/server";
import { getPublicStats } from "@/lib/stats";

export const revalidate = 60;

export async function GET() {
  return NextResponse.json(await getPublicStats(), {
    headers: { "cache-control": "public, s-maxage=60, stale-while-revalidate=120" },
  });
}
