import { logoutAction } from "@/app/actions/auth";

export default function TopBar({
  firstName,
  phaseLabel,
}: {
  firstName: string;
  phaseLabel?: string;
}) {
  return (
    <header className="flex items-center justify-between px-6 py-4 max-w-3xl mx-auto">
      <div>
        <p className="font-display text-tangerine text-lg">Salut {firstName} 👋</p>
        {phaseLabel && (
          <p className="text-xs uppercase tracking-widest text-olivedark font-semibold">
            {phaseLabel}
          </p>
        )}
      </div>
      <form action={logoutAction}>
        <button
          type="submit"
          className="text-sm font-semibold text-inkolive/60 hover:text-tangerine transition-colors focus-ring rounded px-2 py-1"
        >
          Se déconnecter
        </button>
      </form>
    </header>
  );
}
