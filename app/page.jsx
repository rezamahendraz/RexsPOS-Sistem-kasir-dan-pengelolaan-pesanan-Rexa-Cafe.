import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE_NAME, isValidSessionToken } from "./lib/auth.js";
import POSClient from "./pos-client.jsx";

export default async function Home() {
  const session = (await cookies()).get(AUTH_COOKIE_NAME)?.value;
  if (!isValidSessionToken(session)) redirect("/login");

  return <POSClient />;
}
