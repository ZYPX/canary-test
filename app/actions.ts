"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function navigateToDestination(): Promise<never> {
  const cookieStore = await cookies();
  cookieStore.set("canary-visited", Date.now().toString());
  redirect("/destination");
}
