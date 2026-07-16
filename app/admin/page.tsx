import { isAdmin } from "@/lib/admin";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getGameState } from "@/lib/gamestate";
import {
  addQuestionAction,
  deleteQuestionAction,
  moveQuestionAction,
  setPhaseAction,
  resetGuessesAction,
  adminLogoutAction,
} from "@/app/actions/admin";

export const dynamic = "force-dynamic";

const PHASES = [
  { value: 1, label: "Phase 1 — Remplissage", desc: "Tout le monde peut créer son compte et remplir sa fiche." },
  { value: 2, label: "Phase 2 — Devinettes", desc: "Les fiches sont verrouillées, chacun devine qui a écrit quoi." },
  { value: 3, label: "Phase 3 — Résultats", desc: "Les vraies réponses sont révélées à tout le monde." },
];

export default async function AdminPage() {
  if (!isAdmin()) redirect("/admin/login");

  const [questions, users, state, guessCount] = await Promise.all([
    prisma.question.findMany({ orderBy: { order: "asc" } }),
    prisma.user.findMany({ orderBy: { createdAt: "asc" } }),
    getGameState(),
    prisma.guess.count(),
  ]);

  return (
    <main className="min-h-screen pb-24">
      <header className="flex items-center justify-between px-6 py-4 max-w-3xl mx-auto">
        <h1 className="font-display text-tangerine text-xl">Coulisses de la soirée</h1>
        <form action={adminLogoutAction}>
          <button className="text-sm font-semibold text-inkolive/60 hover:text-tangerine focus-ring rounded px-2 py-1">
            Se déconnecter
          </button>
        </form>
      </header>

      <div className="max-w-2xl mx-auto px-6 space-y-10">
        {/* Contrôle des phases */}
        <section>
          <h2 className="font-display text-lg text-olivedark mb-3">Avancement de la soirée</h2>
          <div className="space-y-3">
            {PHASES.map((p) => (
              <form
                key={p.value}
                action={setPhaseAction}
                className={`rounded-2xl border-2 p-4 flex items-center justify-between gap-4 ${
                  state.phase === p.value
                    ? "border-olive bg-olive/10"
                    : "border-inkolive/10 bg-white/70"
                }`}
              >
                <input type="hidden" name="phase" value={p.value} />
                <div>
                  <p className="font-semibold text-inkolive">{p.label}</p>
                  <p className="text-sm text-inkolive/60">{p.desc}</p>
                </div>
                <button
                  type="submit"
                  disabled={state.phase === p.value}
                  className="shrink-0 rounded-full bg-tangerine hover:bg-tangerinedark disabled:opacity-40 disabled:cursor-default transition-colors text-cream text-sm font-semibold px-4 py-2 focus-ring"
                >
                  {state.phase === p.value ? "En cours" : "Activer"}
                </button>
              </form>
            ))}
          </div>
        </section>

        {/* Questions */}
        <section>
          <h2 className="font-display text-lg text-olivedark mb-3">Questions du questionnaire</h2>
          <ul className="space-y-2 mb-4">
            {questions.map((q, i) => (
              <li
                key={q.id}
                className="rounded-xl border-2 border-inkolive/10 bg-white/70 p-3 flex items-center gap-3"
              >
                <span className="font-mono text-xs text-inkolive/40 w-6">{i + 1}</span>
                <p className="flex-1 text-sm text-inkolive">{q.text}</p>
                <form action={moveQuestionAction}>
                  <input type="hidden" name="id" value={q.id} />
                  <input type="hidden" name="direction" value="up" />
                  <button
                    className="text-inkolive/50 hover:text-olive px-1 focus-ring"
                    disabled={i === 0}
                    aria-label="Monter"
                  >
                    ↑
                  </button>
                </form>
                <form action={moveQuestionAction}>
                  <input type="hidden" name="id" value={q.id} />
                  <input type="hidden" name="direction" value="down" />
                  <button
                    className="text-inkolive/50 hover:text-olive px-1 focus-ring"
                    disabled={i === questions.length - 1}
                    aria-label="Descendre"
                  >
                    ↓
                  </button>
                </form>
                <form action={deleteQuestionAction}>
                  <input type="hidden" name="id" value={q.id} />
                  <button
                    className="text-tangerinedark/70 hover:text-tangerinedark text-xs font-semibold px-2 focus-ring"
                  >
                    Supprimer
                  </button>
                </form>
              </li>
            ))}
          </ul>

          <form action={addQuestionAction} className="flex gap-2">
            <input
              name="text"
              placeholder="Nouvelle question..."
              required
              className="flex-1 rounded-xl border-2 border-inkolive/15 bg-white/70 px-4 py-2 text-inkolive focus-ring outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-olive hover:bg-olivedark transition-colors text-cream text-sm font-semibold px-4 py-2 focus-ring"
            >
              Ajouter
            </button>
          </form>
        </section>

        {/* Participants */}
        <section>
          <h2 className="font-display text-lg text-olivedark mb-3">
            Participant·es ({users.length})
          </h2>
          <ul className="rounded-2xl border-2 border-inkolive/10 bg-white/70 divide-y divide-inkolive/10">
            {users.map((u) => (
              <li key={u.id} className="px-4 py-2 flex justify-between text-sm">
                <span className="font-semibold text-inkolive">{u.firstName}</span>
                <span className="font-mono text-inkolive/50">{u.phone}</span>
              </li>
            ))}
            {users.length === 0 && (
              <li className="px-4 py-4 text-sm text-inkolive/50 text-center">
                Personne ne s'est encore inscrit.
              </li>
            )}
          </ul>
        </section>

        {/* Zone dangereuse */}
        <section>
          <h2 className="font-display text-lg text-olivedark mb-3">Zone sensible</h2>
          <form action={resetGuessesAction}>
            <button className="w-full rounded-xl border-2 border-tangerine/40 text-tangerinedark text-sm font-semibold py-3 hover:bg-tangerine/10 transition-colors focus-ring">
              Réinitialiser tous les pronostics ({guessCount})
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
