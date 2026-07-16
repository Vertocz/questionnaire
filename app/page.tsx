import DiscoBall from "@/components/DiscoBall";
import AuthTabs from "@/components/AuthTabs";
import { getCurrentUser } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function HomePage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const user = await getCurrentUser();
  if (user) redirect("/questionnaire");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-16 gap-10">
      <div className="text-center space-y-6">
        <DiscoBall size={140} />
        <div>
          <p className="uppercase tracking-[0.3em] text-xs font-semibold text-olivedark mb-2">
            Ce soir, on danse et on devine
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-tangerine leading-tight">
            Qui es-tu<br />vraiment ?
          </h1>
          <p className="mt-4 text-inkolive/70 max-w-sm mx-auto">
            Réponds à quelques questions, laisse les autres deviner ta fiche,
            et découvre qui te connaît le mieux sur la piste.
          </p>
        </div>
      </div>

      <AuthTabs error={searchParams.error} />
    </main>
  );
}
