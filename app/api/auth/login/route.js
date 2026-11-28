import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  createSessionToken,
  getAuthConfiguration,
  isSameOriginRequest,
  matchesPin,
  SESSION_MAX_AGE_SECONDS,
} from "../../../lib/auth.js";

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 5 * 60 * 1000;
let failedAttempts = 0;
let lockedUntil = 0;

function jsonError(message, status, headers = {}) {
  return NextResponse.json(
    { error: message },
    {
      status,
      headers: { "Cache-Control": "no-store", ...headers },
    },
  );
}

export async function POST(request) {
  if (!isSameOriginRequest(request)) {
    return jsonError("Permintaan tidak diizinkan.", 403);
  }

  const configuration = getAuthConfiguration();
  if (!configuration) {
    return jsonError(
      "Autentikasi belum dikonfigurasi. Atur REXA_POS_PIN dan REXA_POS_SESSION_SECRET di .env.local.",
      503,
    );
  }

  const now = Date.now();
  if (now < lockedUntil) {
    const retryAfter = Math.ceil((lockedUntil - now) / 1000);
    return jsonError(
      "Terlalu banyak percobaan PIN. Coba lagi setelah beberapa menit.",
      429,
      { "Retry-After": String(retryAfter) },
    );
  }
  if (lockedUntil > 0) {
    failedAttempts = 0;
    lockedUntil = 0;
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonError("Permintaan login tidak valid.", 400);
  }

  if (typeof body?.pin !== "string" || !/^\d{6}$/.test(body.pin)) {
    return jsonError("Masukkan PIN yang terdiri dari 6 angka.", 400);
  }

  if (!matchesPin(body.pin, configuration.pin)) {
    failedAttempts += 1;
    if (failedAttempts >= MAX_FAILED_ATTEMPTS) {
      failedAttempts = 0;
      lockedUntil = Date.now() + LOCKOUT_DURATION_MS;
      return jsonError(
        "Terlalu banyak percobaan PIN. Coba lagi setelah 5 menit.",
        429,
        { "Retry-After": String(LOCKOUT_DURATION_MS / 1000) },
      );
    }

    return jsonError("PIN salah. Silakan coba lagi.", 401);
  }

  failedAttempts = 0;
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const response = NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set(
    AUTH_COOKIE_NAME,
    createSessionToken(configuration.secret, expiresAt),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      expires: new Date(expiresAt),
      maxAge: SESSION_MAX_AGE_SECONDS,
    },
  );

  return response;
}
