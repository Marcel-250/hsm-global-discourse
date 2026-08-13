import { NextResponse } from "next/server";

// GET /api/health — simple check that the API layer is wired up.
export async function GET() {
  return NextResponse.json({ status: "ok" });
}
