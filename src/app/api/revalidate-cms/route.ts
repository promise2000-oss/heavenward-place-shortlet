import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const expected = process.env.CMS_REVALIDATION_SECRET;
  const authorization = request.headers.get("authorization");
  const provided = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];

  if (!expected || !provided) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const expectedBuffer = Buffer.from(expected);
  const providedBuffer = Buffer.from(provided);
  if (
    expectedBuffer.length !== providedBuffer.length ||
    !timingSafeEqual(expectedBuffer, providedBuffer)
  ) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  revalidateTag("heavenward-published-content", { expire: 0 });
  return NextResponse.json({ revalidated: true });
}
