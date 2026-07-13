"use client";

import { useState } from "react";
import { pricingFaqs } from "@/lib/planos";

export function PricingFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="border-t border-slate-800 bg-slate-950/50 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Tudo o que você precisa saber antes de começar.
          </p>
        </div>

        <div className="mt-14 space-y-4">
          {pricingFaqs.map((faq, index) => (
            <div
              key={faq.question}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-slate-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                onClick={() => toggle(index)}
                aria-expanded={openIndex === index}
              >
                <span className="font-semibold text-white">
                  {faq.question}
                </span>
                <i
                  className={`fa-solid fa-chevron-down text-sm text-slate-500 transition ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 text-slate-400">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}