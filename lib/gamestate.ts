import { prisma } from "./prisma";

export async function getGameState() {
  const state = await prisma.gameState.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, phase: 1 },
  });
  return state;
}

export async function setPhase(phase: 1 | 2 | 3) {
  return prisma.gameState.upsert({
    where: { id: 1 },
    update: { phase },
    create: { id: 1, phase },
  });
}
