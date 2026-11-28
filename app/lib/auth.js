import { createHmac, timingSafeEqual } from "node:crypto";

export const AUTH_COOKIE_NAME = "rexa-pos-session";
export const SESSION_MAX_AGE_SECONDS = 8 * 60 * 60;

export function getAuthConfiguration() {
  const pin = process.env.REXA_POS_PIN;
  const secret = process.env.REXA_POS_SESSION_SECRET;

  if (!pin || !/^\d{6}$/.test(pin) || !secret || Buffer.byteLength(secret) < 32) {
    return null;
  }

  return { pin, secret };
}

export function matchesPin(providedPin, configuredPin) {
  const provided = Buffer.from(providedPin);
  const configured = Buffer.from(configuredPin);

  return (
    provided.length === configured.length &&
    timingSafeEqual(provided, configured)
  );
}

export function createSessionToken(secret, expiresAt) {
  const expires = String(expiresAt);
  const signature = createHmac("sha256", secret)
    .update(expires)
    .digest("base64url");

  return `${expires}.${signature}`;
}

export function isValidSessionToken(token) {
  const configuration = getAuthConfiguration();
  if (!configuration || typeof token !== "string") return false;

  const [expires, signature, ...extraParts] = token.split(".");
  if (
    extraParts.length > 0 ||
    !/^\d{13}$/.test(expires) ||
    !signature ||
    Number(expires) <= Date.now()
  ) {
    return false;
  }

  const expected = createHmac("sha256", configuration.secret)
    .update(expires)
    .digest();
  const provided = Buffer.from(signature, "base64url");

  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

export function isSameOriginRequest(request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}
