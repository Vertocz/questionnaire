"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { getGameState } from "@/lib/gamestate";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function saveAnswersAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  const state = await getGameState();
  if (state.phase !== 1) {
    // Verrouillé : on ignore silencieusement toute tentative d'écriture.
    return;
  }

  const questions = await prisma.question.findMany();

  await Promise.all(
    questions.map((q) => {
      const text = (formData.get(`q_${q.id}`) as string || "").trim();
      return prisma.answer.upsert({
        where: { userId_questionId: { userId: user!.id, questionId: q.id } },
        update: { text },
        create: { userId: user!.id, questionId: q.id, text },
      });
    })
  );

  revalidatePath("/questionnaire");
}
