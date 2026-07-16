"use server";

import { prisma } from "@/lib/prisma";
import { createUserSession, destroyUserSession } from "@/lib/session";
import { redirect } from "next/navigation";

function normalizePhone(raw: string) {
  return raw.replace(/[^\d+]/g, "");
}

export async function signupAction(formData: FormData) {
  const firstName = (formData.get("firstName") as string || "").trim();
  const phoneRaw = (formData.get("phone") as string || "").trim();
  const phone = normalizePhone(phoneRaw);

  if (!firstName || !phone) {
    return redirect("/?error=" + encodeURIComponent("Merci de remplir prénom et numéro."));
  }

  const existing = await prisma.user.findUnique({ where: { phone } });
  if (existing) {
    return redirect("/?error=" + encodeURIComponent("Ce numéro a déjà un compte, connecte-toi plutôt."));
  }

  const user = await prisma.user.create({ data: { firstName, phone } });
  await createUserSession(user.id);
  redirect("/questionnaire");
}

export async function loginAction(formData: FormData) {
  const phoneRaw = (formData.get("phone") as string || "").trim();
  const phone = normalizePhone(phoneRaw);

  if (!phone) {
    return redirect("/?error=" + encodeURIComponent("Merci d'entrer ton numéro."));
  }

  const user = await prisma.user.findUnique({ where: { phone } });
  if (!user) {
    return redirect("/?error=" + encodeURIComponent("Numéro inconnu, crée d'abord un compte."));
  }

  await createUserSession(user.id);
  redirect("/questionnaire");
}

export async function logoutAction() {
  destroyUserSession();
  redirect("/");
}
