import Link from "next/link";

export function Footer() {
  return (
    <footer id="footer" className="border-t border-slate-800 bg-slate-950 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <p className="text-lg font-bold text-white">
            TI<span className="text-brand-500">TAN</span>
          </p>
          <p className="mt-3 max-w-sm text-sm text-slate-400">
            Performance, disciplina e evolução física em um só lugar.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Treinos
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>
              <Link href="/#features" className="rounded hover:text-white">
                Treinos
              </Link>
            </li>
          </ul>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Planos
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>
              <Link href="/planos" className="rounded hover:text-white">
                Planos
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Contato
          </p>
          <ul className="mt-4 space-y-2 text-sm text-slate-400">
            <li>
              <Link href="/contato" className="rounded hover:text-white">
                Contato
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl px-4 text-center text-xs text-slate-600 sm:px-6 lg:px-8">
        © 2026 TITAN Fitness — Todos os direitos reservados.
      </p>
    </footer>
  );
}