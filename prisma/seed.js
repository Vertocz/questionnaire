// Peuple la base avec les questions de départ.
// Lancé automatiquement par `prisma db seed` (voir package.json).
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const DEFAULT_QUESTIONS = [
  "Qu'est-ce qui t'intéresse le plus en ce moment ?",
  "Si tu pouvais avoir la réponse à un grand mystère, lequel choisirais-tu ?",
  "Si tu pouvais tout apprendre d'un domaine en un claquement de doigts, lequel choisirais-tu ?",
  "Cite une œuvre que tu trouves particulièrement intéressante, et dis éventuellement pourquoi.",
];

async function main() {
  const existing = await prisma.question.count();
  if (existing > 0) {
    console.log(`Il y a déjà ${existing} question(s), le seed ne fait rien.`);
    return;
  }

  for (let i = 0; i < DEFAULT_QUESTIONS.length; i++) {
    await prisma.question.create({
      data: { text: DEFAULT_QUESTIONS[i], order: i },
    });
  }
  console.log(`${DEFAULT_QUESTIONS.length} questions créées.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
