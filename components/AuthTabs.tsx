"use client";

import { useState } from "react";
import { loginAction, signupAction } from "@/app/actions/auth";

export default function AuthTabs({ error }: { error?: string }) {
  const [tab, setTab] = useState<"login" | "signup">("login");

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex rounded-full bg-cream border-2 border-inkolive/20 p-1 mb-6">
        <button
          type="button"
          onClick={() => setTab("login")}
          className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors focus-ring ${
            tab === "login" ? "bg-olive text-cream" : "text-inkolive/70"
          }`}
        >
          Je me connecte
        </button>
        <button
          type="button"
          onClick={() => setTab("signup")}
          className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors focus-ring ${
            tab === "signup" ? "bg-tangerine text-cream" : "text-inkolive/70"
          }`}
        >
          Je crée mon compte
        </button>
      </div>

      {error && (
        <p className="mb-4 rounded-xl bg-tangerine/15 border border-tangerine/40 px-4 py-3 text-sm text-tangerinedark font-medium">
          {error}
        </p>
      )}

      {tab === "login" ? (
        <form action={loginAction} className="space-y-4">
          <label className="block text-sm font-semibold text-inkolive/80">
            Numéro de téléphone
            <input
              name="phone"
              type="tel"
              required
              placeholder="06 12 34 56 78"
              className="mt-1 w-full rounded-xl border-2 border-inkolive/15 bg-white/70 px-4 py-3 text-inkolive focus-ring outline-none"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-olive hover:bg-olivedark transition-colors text-cream font-display tracking-wide py-3 focus-ring"
          >
            Entrer sur la piste
          </button>
        </form>
      ) : (
        <form action={signupAction} className="space-y-4">
          <label className="block text-sm font-semibold text-inkolive/80">
            Prénom
            <input
              name="firstName"
              type="text"
              required
              placeholder="Ton prénom"
              className="mt-1 w-full rounded-xl border-2 border-inkolive/15 bg-white/70 px-4 py-3 text-inkolive focus-ring outline-none"
            />
          </label>
          <label className="block text-sm font-semibold text-inkolive/80">
            Numéro de téléphone
            <input
              name="phone"
              type="tel"
              required
              placeholder="06 12 34 56 78"
              className="mt-1 w-full rounded-xl border-2 border-inkolive/15 bg-white/70 px-4 py-3 text-inkolive focus-ring outline-none"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-tangerine hover:bg-tangerinedark transition-colors text-cream font-display tracking-wide py-3 focus-ring"
          >
            Créer mon badge
          </button>
        </form>
      )}
    </div>
  );
}
