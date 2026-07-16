import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getGameState } from "@/lib/gamestate";
import TopBar from "@/components/TopBar";

export const dynamic = "force-dynamic";

export default async function ResultsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  const state = await getGameState();

  if (state.phase !== 3) {
    return (
      <main className="min-h-screen">
        <TopBar firstName={user.firstName} phaseLabel="En attente" />
        <div className="max-w-xl mx-auto px-6 text-center mt-16">
          <p className="rounded-2xl border-2 border-dashed border-olive/40 p-8 text-inkolive/70">
            Les résultats ne sont pas encore révélés. L'organisateur appuiera
            bientôt sur le bouton magique ✨
          </p>
        </div>
      </main>
    );
  }

  const [allUsers, myGuesses] = await Promise.all([
    prisma.user.findMany({ orderBy: { firstName: "asc" } }),
    prisma.guess.findMany({ where: { guesserId: user.id } }),
  ]);

  const usersById = new Map(allUsers.map((u) => [u.id, u]));
  const guessByTarget = new Map(myGuesses.map((g) => [g.targetUserId, g.guessedUserId]));
  const others = allUsers.filter((u) => u.id !== user.id);

  const total = others.length;
  const correct = others.filter((o) => guessByTarget.get(o.id) === o.id).length;

  return (
    <main className="min-h-screen pb-24">
      <TopBar firstName={user.firstName} phaseLabel="Phase 3 · Les vraies réponses" />

      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="font-display text-3xl text-tangerine">
            {correct} / {total}
          </p>
          <p className="text-inkolive/70 mt-1">bonnes réponses trouvées</p>
        </div>

        <div className="space-y-3">
          {others.map((o, i) => {
            const myGuessId = guessByTarget.get(o.id);
            const myGuessUser = myGuessId ? usersById.get(myGuessId) : undefined;
            const isCorrect = myGuessId === o.id;
            return (
              <div
                key={o.id}
                className={`rounded-2xl border-2 p-4 flex items-center justify-between ${
                  isCorrect
                    ? "border-olive/50 bg-olive/10"
                    : "border-tangerine/40 bg-tangerine/5"
                }`}
              >
                <div>
                  <p className="text-xs font-mono text-inkolive/50">
                    Fiche n°{String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="font-semibold text-inkolive">
                    C'était <span className="text-olivedark">{o.firstName}</span>
                  </p>
                  {myGuessUser ? (
                    <p className="text-sm text-inkolive/70">
                      Tu avais dit : {myGuessUser.firstName}
                    </p>
                  ) : (
                    <p className="text-sm text-inkolive/40 italic">Pas de pronostic</p>
                  )}
                </div>
                <span className="text-2xl">{isCorrect ? "🎉" : "❌"}</span>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
