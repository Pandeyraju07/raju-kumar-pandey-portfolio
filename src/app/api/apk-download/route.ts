import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getApkUrl } from "@/server/apk-registry";

type DownloadBody = {
  slug?: string;
  password?: string;
};

function passwordsMatch(provided: string, expected: string) {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const expected = process.env.APK_DOWNLOAD_PASSWORD;

  if (!expected) {
    return NextResponse.json(
      { error: "Download password is not configured on the server." },
      { status: 503 },
    );
  }

  let body: DownloadBody;
  try {
    body = (await request.json()) as DownloadBody;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const slug = body.slug?.trim();
  const password = body.password ?? "";

  if (!slug) {
    return NextResponse.json({ error: "Missing demo slug." }, { status: 400 });
  }

  if (!password || !passwordsMatch(password, expected)) {
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const apkUrl = getApkUrl(slug);
  if (!apkUrl) {
    return NextResponse.json({ error: "APK not available for this demo." }, { status: 404 });
  }

  return NextResponse.json({ url: apkUrl });
}
