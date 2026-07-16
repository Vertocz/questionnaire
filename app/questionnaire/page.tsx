import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getGameState } from "@/lib/gamestate";
import { saveAnswersAction } from "@/app/actions/questionnaire";
import TopBar from "@/components/TopBar";

export const dynamic = "force-dynamic";

export default async function QuestionnairePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/");

  const [questions, answers, state] = await Promise.all([
    prisma.question.findMany({ orderBy: { order: "asc" } }),
    prisma.answer.findMany({ where: { userId: user.id } }),
    getGameState(),
  ]);

  const answerMap = new Map(answers.map((a) => [a.questionId, a.text]));
  const locked = state.phase !== 1;

  return (
    <main className="min-h-screen pb-24">
      <TopBar
        firstName={user.firstName}
        phaseLabel={locked ? "La fiche est verrouillée — la suite a commencé" : "Phase 1 · Remplis ta fiche"}
      />

      <div className="max-w-2xl mx-auto px-6">
        <h1 className="font-display text-2xl text-olivedark mb-2">Ta fiche perso</h1>
        <p className="text-inkolive/70 mb-8">
          {locked
            ? "Tu ne peux plus modifier tes réponses pour le moment, mais tu peux les relire."
            : "Prends ton temps, tu pourras revenir modifier tes réponses tant que la phase de devinettes n'a pas commencé."}
        </p>

        {questions.length === 0 ? (
          <p className="rounded-2xl border-2 border-dashed border-olive/40 p-6 text-center text-inkolive/60">
            Aucune question pour l'instant — l'organisateur doit en ajouter depuis l'admin.
          </p>
        ) : (
          <form action={saveAnswersAction} className="space-y-6">
            {questions.map((q, i) => (
              <div
                key={q.id}
                className="rounded-2xl bg-white/70 border-2 border-inkolive/10 p-5 shadow-sm"
              >
                <label className="block">
                  <span className="text-xs font-mono text-tangerinedark">
                    Question {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="font-semibold text-inkolive mt-1 mb-3">{q.text}</p>
                  <textarea
                    name={`q_${q.id}`}
                    defaultValue={answerMap.get(q.id) || ""}
                    disabled={locked}
                    rows={3}
                    className="w-full rounded-xl border-2 border-inkolive/15 bg-cream/60 px-4 py-3 text-inkolive focus-ring outline-none disabled:opacity-60 disabled:cursor-not-allowed"
                    placeholder="Ta réponse..."
                  />
                </label>
              </div>
            ))}

            {!locked && (
              <button
                type="submit"
                className="w-full rounded-full bg-olive hover:bg-olivedark transition-colors text-cream font-display tracking-wide py-3 focus-ring"
              >
                Enregistrer ma fiche
              </button>
            )}
          </form>
        )}
      </div>
    </main>
  );
}
