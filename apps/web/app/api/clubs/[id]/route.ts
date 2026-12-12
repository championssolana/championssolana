import { NextResponse } from "next/server";
import { getClub } from "@champions/config";
import { getClubMarket } from "@/lib/market";

export const revalidate = 60;

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const club = getClub(id);
  if (!club) return NextResponse.json({ error: "club not found" }, { status: 404 });
  return NextResponse.json(
    { club, market: await getClubMarket(id) },
    { headers: { "cache-control": "public, s-maxage=60, stale-while-revalidate=120" } }
  );
}
