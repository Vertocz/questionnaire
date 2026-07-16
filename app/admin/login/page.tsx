import { adminLoginAction } from "@/app/actions/admin";
import { isAdmin } from "@/lib/admin";
import { redirect } from "next/navigation";

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  if (isAdmin()) redirect("/admin");

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-2xl text-olivedark mb-1 text-center">
          Coulisses
        </h1>
        <p className="text-center text-inkolive/60 text-sm mb-8">
          Réservé à l'organisateur·rice de la soirée.
        </p>

        {searchParams.error && (
          <p className="mb-4 rounded-xl bg-tangerine/15 border border-tangerine/40 px-4 py-3 text-sm text-tangerinedark font-medium">
            {searchParams.error}
          </p>
        )}

        <form action={adminLoginAction} className="space-y-4">
          <label className="block text-sm font-semibold text-inkolive/80">
            Mot de passe admin
            <input
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-xl border-2 border-inkolive/15 bg-white/70 px-4 py-3 text-inkolive focus-ring outline-none"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-inkolive hover:bg-black transition-colors text-cream font-display tracking-wide py-3 focus-ring"
          >
            Entrer
          </button>
        </form>
      </div>
    </main>
  );
}
