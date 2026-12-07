export const PACKAGES = { base: 100, optimal: 200, premium: 500 };
export const EXTRAS = { decor: 2000, sound: 1500, host: 1000 };
export const DEFAULT_STATE = { event: 'corporate', guests: 100, package: 'optimal', extras: [], date: '', lang: 'ru' };

export function normalizeState(value = {}) {
  const n = Number(value.guests);
  return {
    event: ['corporate', 'wedding', 'birthday'].includes(value.event) ? value.event : 'corporate',
    guests: Number.isFinite(n) ? Math.max(20, Math.min(600, Math.round(n / 5) * 5)) : 100,
    package: Object.hasOwn(PACKAGES, value.package) ? value.package : 'optimal',
    extras: Array.isArray(value.extras) ? [...new Set(value.extras.filter(k => Object.hasOwn(EXTRAS, k)))] : [],
    date: validDate(value.date) ? value.date : '',
    lang: value.lang === 'uz' ? 'uz' : 'ru',
  };
}

export function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + 'T12:00:00');
  return !Number.isNaN(+d) && d.getFullYear() === +value.slice(0, 4) && d.getMonth() + 1 === +value.slice(5, 7) && d.getDate() === +value.slice(8, 10);
}

export function calculate(value) {
  const state = normalizeState(value);
  const menu = PACKAGES[state.package] * state.guests;
  const extras = state.extras.reduce((sum, key) => sum + EXTRAS[key], 0);
  return { menu, extras, total: menu + extras, perPerson: (menu + extras) / state.guests };
}

export const formatMoney = value => new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 }).format(value).replace(/[\u00a0\u202f]/g, ' ');

export function formatDate(value, lang = 'ru') {
  if (!validDate(value)) return '';
  const months = lang === 'uz'
    ? ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']
    : ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  return `${Number(value.slice(8))}${lang === 'uz' ? '-' : ' '}${months[Number(value.slice(5, 7)) - 1]} ${value.slice(0, 4)}${lang === 'uz' ? '' : ' г.'}`;
}

export function telegramRequest(value, t) {
  const state = normalizeState(value);
  const bill = calculate(state);
  return [
    'Samarkand Grand Hall', t.requestTitle,
    `${t.eventLabel}: ${t.events[state.event]}`,
    `${t.guestsLabel}: ${state.guests}`,
    `${t.menuLabel}: ${t.packages[state.package]} (${formatMoney(PACKAGES[state.package])} USD)`,
    `${t.extrasLabel}: ${state.extras.length ? state.extras.map(k => `${t.extras[k]} (${formatMoney(EXTRAS[k])} USD)`).join(', ') : t.noExtras}`,
    `${t.dateLabel}: ${state.date ? state.date.split('-').reverse().join('.') : t.noDate}`,
    `${t.totalLabel}: ${formatMoney(bill.total)} USD`,
    `${t.personLabel}: ${formatMoney(bill.perPerson)} USD${Number.isInteger(bill.perPerson * 100) ? '' : ` (${t.rounded})`}`,
    t.requestEnd,
  ].join('\n');
}

export function telegramUrl(value, t, username = 'heisgraper') {
  return `https://t.me/${encodeURIComponent(username)}?text=${encodeURIComponent(telegramRequest(value, t))}`;
}
