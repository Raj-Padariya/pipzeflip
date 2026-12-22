import { NextResponse } from "next/server";

// Site stays private until launch: every request on Vercel gets a 404; local dev is untouched.
export function proxy() {
  if (!process.env.VERCEL) return NextResponse.next();
  return new NextResponse("Not found", {
    status: 404,
    headers: { "X-Robots-Tag": "noindex, nofollow" },
  });
}
