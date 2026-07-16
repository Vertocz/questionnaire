"use server";

import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";
import { getGameState } from "@/lib/gamestate";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function saveGuessAction(formData: FormData) {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  const state = await getGameState();
  if (state.phase !== 2) return;

  const targetUserId = formData.get("targetUserId") as string;
  const guessedUserId = formData.get("guessedUserId") as string;

  if (!targetUserId || !guessedUserId) return;
  if (targetUserId === user!.id) return;

  await prisma.guess.upsert({
    where: { guesserId_targetUserId: { guesserId: user!.id, targetUserId } },
    update: { guessedUserId },
    create: { guesserId: user!.id, targetUserId, guessedUserId },
  });

  revalidatePath("/guess");
}
