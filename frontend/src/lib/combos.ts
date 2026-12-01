/**
 * Combos y promos de temporada que se muestran en el inicio.
 * Son pocos y cambian por campaña, así que viven en el código (no en Supabase): para una campaña nueva,
 * se edita esta lista. Sin precios a propósito: el precio promo se confirma por WhatsApp.
 */

export interface Combo {
  id: string;
  title: string;
  /** Línea destacada del combo (la promo en sí). */
  highlight: string;
  description: string;
  products: string[];
  image: string;
  /** Fechas en formato AAAA-MM-DD, ambas inclusive. */
  from: string;
  to: string;
  /** Mensaje que se abre en WhatsApp al pedir el combo. */
  whatsappText: string;
}

export const COMBO_CONDITIONS = [
  'Sin mínimo de compra',
  'Precio promo por kilo: consultalo por WhatsApp',
  'Envíos a Santiago capital y La Banda en pedidos desde $40.000',
];

export const COMBOS: Combo[] = [
  {
    id: 'condimentos-10-1',
    title: 'Combo condimentos',
    highlight: 'Llevá 10 kg y 1 kg es de regalo',
    description: 'En todos los condimentos y especias, Alicante y Especial. Son 10 kg de un mismo producto.',
    products: ['Pimentón', 'Orégano', 'Comino', 'Provenzal', 'Pimienta', 'Chimichurri', 'Ají', 'Y todas las especias'],
    image: '/promos/pimenton.webp',
    from: '2026-12-01',
    to: '2026-12-05',
    whatsappText: 'Hola Karim, quiero la promo 10 + 1 en condimentos (10 kg + 1 kg de regalo). El condimento que quiero es: ',
  },
  {
    id: 'pan-dulce',
    title: 'Combo pan dulce',
    highlight: 'Frutas abrillantadas a precio promo por kilo',
    description: 'Con nueces, pasas de uva y chips de chocolate para completar tu pan dulce.',
    products: ['Frutas abrillantadas', 'Nueces', 'Pasas de uva', 'Chips de chocolate'],
    image: '/promos/frutas.webp',
    from: '2026-12-05',
    to: '2026-12-10',
    whatsappText: 'Hola Karim, quiero el combo pan dulce (frutas abrillantadas, nueces, pasas y chips).',
  },
  {
    id: 'mesa-navidena',
    title: 'Combo mesa navideña',
    highlight: 'Nueces doradas y blancas a precio promo por kilo',
    description: 'Con almendras, mix de frutos secos, granola, pistachos, avellanas y pasas de uva.',
    products: ['Nueces', 'Almendras', 'Mix de frutos secos', 'Granola', 'Pistachos', 'Avellanas', 'Pasas de uva'],
    image: '/promos/nueces.webp',
    from: '2026-12-10',
    to: '2026-12-15',
    whatsappText: 'Hola Karim, quiero el combo mesa navideña (nueces, almendras y frutos secos).',
  },
];

export type ComboStatus = 'vigente' | 'proximo' | 'terminado';

/** Fecha de hoy como AAAA-MM-DD en la hora local del visitante (comparable como texto con from/to). */
export function todayKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function comboStatus(combo: Combo, today: string): ComboStatus {
  if (today < combo.from) return 'proximo';
  if (today > combo.to) return 'terminado';
  return 'vigente';
}

/** Combos que todavía no terminaron: primero los vigentes, después los próximos por fecha. */
export function visibleCombos(combos: Combo[], today: string): { combo: Combo; status: ComboStatus }[] {
  return combos
    .map((combo) => ({ combo, status: comboStatus(combo, today) }))
    .filter((c) => c.status !== 'terminado')
    .sort((a, b) => (a.status === b.status ? a.combo.from.localeCompare(b.combo.from) : a.status === 'vigente' ? -1 : 1));
}

/** "1 al 5 de diciembre" a partir de dos fechas AAAA-MM-DD del mismo mes. */
export function formatRange(from: string, to: string): string {
  const months = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const [, fm, fd] = from.split('-').map(Number);
  const [, tm, td] = to.split('-').map(Number);
  return fm === tm ? `${fd} al ${td} de ${months[tm - 1]}` : `${fd} de ${months[fm - 1]} al ${td} de ${months[tm - 1]}`;
}
