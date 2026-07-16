"use server";

import { prisma } from "@/lib/prisma";
import { checkAdminPassword, createAdminSession, destroyAdminSession, isAdmin } from "@/lib/admin";
import { setPhase } from "@/lib/gamestate";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function adminLoginAction(formData: FormData) {
  const password = (formData.get("password") as string) || "";
  if (!checkAdminPassword(password)) {
    redirect("/admin/login?error=" + encodeURIComponent("Mot de passe incorrect."));
  }
  createAdminSession();
  redirect("/admin");
}

export async function adminLogoutAction() {
  destroyAdminSession();
  redirect("/admin/login");
}

export async function addQuestionAction(formData: FormData) {
  if (!isAdmin()) redirect("/admin/login");
  const text = ((formData.get("text") as string) || "").trim();
  if (!text) return;
  const count = await prisma.question.count();
  await prisma.question.create({ data: { text, order: count } });
  revalidatePath("/admin");
  revalidatePath("/questionnaire");
}

export async function deleteQuestionAction(formData: FormData) {
  if (!isAdmin()) redirect("/admin/login");
  const id = formData.get("id") as string;
  if (!id) return;
  await prisma.question.delete({ where: { id } });
  revalidatePath("/admin");
  revalidatePath("/questionnaire");
}

export async function moveQuestionAction(formData: FormData) {
  if (!isAdmin()) redirect("/admin/login");
  const id = formData.get("id") as string;
  const direction = formData.get("direction") as string; // "up" | "down"

  const questions = await prisma.question.findMany({ orderBy: { order: "asc" } });
  const idx = questions.findIndex((q) => q.id === id);
  if (idx === -1) return;
  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= questions.length) return;

  const a = questions[idx];
  const b = questions[swapIdx];
  await prisma.$transaction([
    prisma.question.update({ where: { id: a.id }, data: { order: b.order } }),
    prisma.question.update({ where: { id: b.id }, data: { order: a.order } }),
  ]);

  revalidatePath("/admin");
  revalidatePath("/questionnaire");
}

export async function setPhaseAction(formData: FormData) {
  if (!isAdmin()) redirect("/admin/login");
  const phase = Number(formData.get("phase"));
  if (![1, 2, 3].includes(phase)) return;
  await setPhase(phase as 1 | 2 | 3);
  revalidatePath("/admin");
  revalidatePath("/questionnaire");
  revalidatePath("/guess");
  revalidatePath("/results");
}

export async function resetGuessesAction() {
  if (!isAdmin()) redirect("/admin/login");
  await prisma.guess.deleteMany({});
  revalidatePath("/admin");
}
