import { NextResponse } from "next/server";

export async function GET() {
  const now = new Date();
  return NextResponse.json({
    ok: true,
    service: "agentic-c0c3b94a",
    time: now.toISOString(),
    tzOffsetMinutes: now.getTimezoneOffset(),
    runtime: "edge-compatible",
  });
}
