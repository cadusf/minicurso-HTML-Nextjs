import { comparisonRows } from "@/lib/planos";

export function PricingComparison() {
  return (
    <section className="border-t border-slate-800 bg-slate-900/30 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Compare os planos
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Visão rápida do que cada tier oferece.
          </p>
        </div>

        <div className="mt-14 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/60 shadow-xl shadow-black/30">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/80 text-left">
                <th className="px-6 py-4 text-sm font-semibold text-slate-500">
                  Recurso
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-300">
                  Starter
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-brand-500">
                  Pro
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-300">
                  Elite
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr
                  key={row.feature}
                  className="border-b border-slate-800/50 last:border-0"
                >
                  <td className="px-6 py-4 font-medium text-white">
                    {row.feature}
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    {typeof row.starter === "boolean" ? (
                      row.starter ? (
                        <i
                          className="fa-solid fa-check text-brand-500"
                          aria-hidden="true"
                        />
                      ) : (
                        <i
                          className="fa-solid fa-xmark text-slate-600"
                          aria-hidden="true"
                        />
                      )
                    ) : (
                      row.starter
                    )}
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    {typeof row.pro === "boolean" ? (
                      row.pro ? (
                        <i
                          className="fa-solid fa-check text-brand-500"
                          aria-hidden="true"
                        />
                      ) : (
                        <i
                          className="fa-solid fa-xmark text-slate-600"
                          aria-hidden="true"
                        />
                      )
                    ) : (
                      row.pro
                    )}
                  </td>
                  <td className="px-6 py-4 text-slate-400">
                    {typeof row.elite === "boolean" ? (
                      row.elite ? (
                        <i
                          className="fa-solid fa-check text-brand-500"
                          aria-hidden="true"
                        />
                      ) : (
                        <i
                          className="fa-solid fa-xmark text-slate-600"
                          aria-hidden="true"
                        />
                      )
                    ) : (
                      row.elite
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}