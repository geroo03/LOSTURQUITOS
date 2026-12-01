import { useMemo } from 'react';
import { waLink } from '../lib/config';
import { COMBOS, COMBO_CONDITIONS, formatRange, todayKey, visibleCombos } from '../lib/combos';

/** Combos de temporada en el inicio. Si no hay ninguno vigente o próximo, la sección no aparece. */
export function CombosSection() {
  const combos = useMemo(() => visibleCombos(COMBOS, todayKey()), []);
  if (combos.length === 0) return null;

  return (
    <section aria-labelledby="combos-title" className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5 px-1">
        <span className="font-display text-mostaza-oscura text-[11px] sm:text-xs tracking-[0.25em] uppercase">Promos de temporada</span>
        <h2 id="combos-title" className="font-serif text-xl sm:text-2xl text-norte font-bold">
          Combos
        </h2>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {combos.map(({ combo, status }) => (
          <li
            key={combo.id}
            className="rounded-2xl overflow-hidden bg-white border border-mostaza/40 shadow-sm flex flex-col"
          >
            <div className="relative h-36 sm:h-40 bg-marfil-200">
              <img src={combo.image} alt="" loading="lazy" className="w-full h-full object-cover" />
              <span
                className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shadow-sm ${
                  status === 'vigente' ? 'bg-oferta text-white' : 'bg-norte text-mostaza'
                }`}
              >
                {status === 'vigente' ? 'Vigente' : 'Próximamente'} · {formatRange(combo.from, combo.to)}
              </span>
            </div>

            <div className="p-4 sm:p-5 flex flex-col gap-2 flex-1">
              <h3 className="font-serif text-lg font-bold text-norte">{combo.title}</h3>
              <p className="text-sm font-bold text-oferta-oscura leading-snug">{combo.highlight}</p>
              <p className="text-xs sm:text-sm text-gris leading-snug">{combo.description}</p>
              <ul className="flex flex-wrap gap-1.5 mt-1" aria-label="Productos del combo">
                {combo.products.map((p) => (
                  <li key={p} className="px-2.5 py-1 rounded-full bg-marfil-100 border border-marfil-300 text-[11px] font-semibold text-tinta">
                    {p}
                  </li>
                ))}
              </ul>

              <a
                href={waLink(combo.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-3"
              >
                <span className="w-full py-3 rounded-xl bg-[#1ebe5d] hover:bg-[#19a550] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]">
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>{status === 'vigente' ? 'Pedir este combo' : 'Reservar por WhatsApp'}</span>
                </span>
              </a>
            </div>
          </li>
        ))}
      </ul>

      <ul className="flex flex-wrap gap-x-4 gap-y-1 px-1 text-[11px] sm:text-xs text-gris">
        {COMBO_CONDITIONS.map((c) => (
          <li key={c} className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px] text-oliva">check_circle</span>
            {c}
          </li>
        ))}
      </ul>
    </section>
  );
}
