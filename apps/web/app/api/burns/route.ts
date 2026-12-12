import { NextResponse } from "next/server";
import { getBurnHistory } from "@/lib/stats";

export const revalidate = 60;

export async function GET() {
  const { cycles, state } = await getBurnHistory();
  return NextResponse.json(
    { state, count: cycles.length, cycles },
    { headers: { "cache-control": "public, s-maxage=60, stale-while-revalidate=120" } }
  );
}
