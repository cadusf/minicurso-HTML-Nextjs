import type { Metadata } from "next";
import { PlanoCard } from "@/components/PlanoCard";  // ← Mudou para PlanoCard
import { PricingComparison } from "@/components/PricingComparison";
import { PricingFaq } from "@/components/PricingFaq";

export const metadata: Metadata = {
  title: "Planos",
  description:
    "Planos que evoluem com você — do primeiro treino à performance elite, sem surpresas.",
};

export default function PlanosPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950 py-20 sm:py-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -20%, #FF3B30, transparent)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">
            Planos
          </p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Planos que evoluem com você
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            Do primeiro treino à performance elite — mesma metodologia TITAN, sem surpresas.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <PlanoCard />  {/* ← Agora usa PlanoCard */}
        </div>
      </section>

      <PricingComparison />
      <PricingFaq />
    </>
  );
}