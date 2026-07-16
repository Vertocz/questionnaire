import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getGameState } from "@/lib/gamestate";
import { saveGuessAction } from "@/app/actions/guess";
import TopBar from "@/components/TopBar";

export const dynamic = "force-dynamic";

export default async function GuessPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  const state = await getGameState();
  if (state.phase === 1) {
    return (
      <main className="min-h-screen">
        <TopBar firstName={user.firstName} phaseLabel="Phase 1 · en cours" />
        <div className="max-w-xl mx-auto px-6 text-center mt-16">
          <p className="rounded-2xl border-2 border-dashed border-olive/40 p-8 text-inkolive/70">
            La phase de devinettes n'a pas encore démarré. Reviens quand
            l'organisateur aura ouvert le bal 🕺
          </p>
        </div>
      </main>
    );
  }

  const [allUsers, questions, allAnswers, myGuesses] = await Promise.all([
    prisma.user.findMany({ orderBy: { firstName: "asc" } }),
    prisma.question.findMany({ orderBy: { order: "asc" } }),
    prisma.answer.findMany(),
    prisma.guess.findMany({ where: { guesserId: user.id } }),
  ]);

  const guessMap = new Map(myGuesses.map((g) => [g.targetUserId, g.guessedUserId]));
  const othersForDropdown = allUsers.filter((u) => u.id !== user.id);
  const fiches = allUsers.filter((u) => u.id !== user.id);

  const answersByUser = new Map<string, Map<string, string>>();
  for (const a of allAnswers) {
    if (!answersByUser.has(a.userId)) answersByUser.set(a.userId, new Map());
    answersByUser.get(a.userId)!.set(a.questionId, a.text);
  }

  return (
    <main className="min-h-screen pb-24">
      <TopBar firstName={user.firstName} phaseLabel="Phase 2 · Devine qui a écrit quoi" />

      <div className="max-w-2xl mx-auto px-6">
        <h1 className="font-display text-2xl text-olivedark mb-2">Les fiches mystère</h1>
        <p className="text-inkolive/70 mb-8">
          Voici les réponses de tout le monde, sans les noms. Choisis qui,
          selon toi, a écrit chaque fiche.
        </p>

        <div className="space-y-8">
          {fiches.map((fiche, i) => {
            const ficheAnswers = answersByUser.get(fiche.id) || new Map();
            const currentGuess = guessMap.get(fiche.id) || "";
            return (
              <div
                key={fiche.id}
                className="rounded-2xl bg-white/70 border-2 border-inkolive/10 p-5 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="vinyl w-9 h-9 flex-shrink-0">
                    <div className="vinyl-label w-3 h-3 bg-cream" />
                  </div>
                  <span className="font-mono text-xs text-tangerinedark">
                    Fiche n°{String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <dl className="space-y-3 mb-5">
                  {questions.map((q) => (
                    <div key={q.id}>
                      <dt className="text-xs font-semibold text-olivedark">{q.text}</dt>
                      <dd className="text-inkolive/85 mt-0.5">
                        {ficheAnswers.get(q.id) || <span className="italic text-inkolive/40">— pas de réponse —</span>}
                      </dd>
                    </div>
                  ))}
                </dl>

                <form action={saveGuessAction} className="flex flex-wrap items-center gap-3">
                  <input type="hidden" name="targetUserId" value={fiche.id} />
                  <label className="text-sm font-semibold text-inkolive/70">
                    Ma réponse :
                  </label>
                  <select
                    name="guessedUserId"
                    defaultValue={currentGuess}
                    className="rounded-full border-2 border-inkolive/15 bg-cream px-4 py-2 text-inkolive focus-ring outline-none"
                  >
                    <option value="" disabled>
                      Choisis un prénom...
                    </option>
                    {othersForDropdown.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.firstName}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="rounded-full bg-tangerine hover:bg-tangerinedark transition-colors text-cream text-sm font-semibold px-4 py-2 focus-ring"
                  >
                    Valider
                  </button>
                  {currentGuess && (
                    <span className="text-xs text-olivedark font-semibold">✓ enregistré</span>
                  )}
                </form>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
