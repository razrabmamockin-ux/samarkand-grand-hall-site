import { PACKAGES, DEFAULT_STATE, normalizeState, calculate, formatMoney, formatDate, telegramUrl } from './calculator.mjs';

const COPY = {
  ru: {
    pageTitle: 'Samarkand Grand Hall — ваш праздник в Самарканде',
    developerCredit: 'Создано RG Studio', navAbout: 'О площадке', navCalc: 'Калькулятор', contact: 'Связаться',
    eyebrow: 'Самарканд · Банкетный зал',
    heroStart: 'Банкеты, свадьбы и новогодние корпоративы', heroPlace: 'в Самарканде',
    heroText: 'Рассчитайте точную стоимость мероприятия за 30 секунд',
    calcCta: 'Рассчитать стоимость', heroFoot: 'От камерного вечера до большого торжества',
    photoLabel: 'Здесь будет фото вашего зала', photoMeta: 'Samarkand Grand Hall · Демо-визуализация',
    calcEyebrow: 'Планируем с удовольствием', calcTitle: 'Ваш праздник начинается здесь',
    calcText: 'Выберите детали — мы посчитаем всё остальное.',
    eventLabel: 'Тип мероприятия', events: { corporate: 'Корпоратив', wedding: 'Свадьба / Той', birthday: 'День рождения / Юбилей' },
    guestsLabel: 'Количество гостей', guestUnit: 'гостей', menuLabel: 'Пакет меню',
    packages: { base: 'Базовый', optimal: 'Оптимальный', premium: 'Премиум' },
    descriptions: { base: 'Холодные закуски, 2 салата, 2 горячих блюда, чай и хлеб.', optimal: 'Расширенное меню, плов / шашлык, фрукты и напитки.', premium: 'Авторская подача, морепродукты / мясное ассорти, десертный стол.' },
    perGuest: 'USD / чел', recommended: 'Рекомендуем', extrasLabel: 'Особенные детали',
    extras: { decor: 'Оформление зала', sound: 'Звук и свет', host: 'Ведущий вечера' },
    optional: 'По желанию', dateLabel: 'Желаемая дата', dateHint: 'Можно выбрать позже. Доступность подтвердит менеджер.',
    summaryEyebrow: 'Ваше торжество', summaryTitle: 'Всё складывается',
    totalLabel: 'Итоговая стоимость', personLabel: 'На 1 персону', menuSubtotal: 'Меню', extraSubtotal: 'Дополнительные опции',
    noExtras: 'Без дополнительных опций', noDate: 'Дата не определена', datePending: 'Дату выберем позже',
    rounded: 'округлено', roundedHint: 'Стоимость на персону округлена до цента.',
    telegram: 'Отправить расчёт в Telegram', quoteHint: 'Предварительный расчёт. Меню, дату и итоговые условия подтвердит менеджер.',
    demoTelegram: 'Демо: получатель Telegram — @username.',
    aboutEyebrow: 'О площадке', aboutTitle: 'Пространство для важных моментов',
    aboutText: 'Когда место становится частью вашей истории. Продуманное пространство для встреч, которые хочется запомнить.',
    capacity: 'До 600 гостей', capacityText: 'Место для близких, друзей и всей вашей команды.',
    parking: 'Собственная парковка', parkingText: 'Удобное начало вечера для каждого гостя.',
    organization: 'Организация под ключ', organizationText: 'Поможем собрать все детали в один красивый праздник.',
    galleryMain: 'Пространство вашего торжества', galleryDetail: 'Внимание к каждой детали', placeholder: 'Место для фотографии',
    contactEyebrow: 'Будем рады знакомству', contactTitle: 'Обсудим ваш праздник?',
    contactText: 'Поделитесь идеей. Вместе найдём её лучшее воплощение.',
    addressLabel: 'Где мы', address: 'г. Самарканд', addressNote: 'Точный адрес будет добавлен',
    hoursLabel: 'Демо-график работы', hours: 'Ежедневно, 10:00–23:00',
    call: 'Позвонить', write: 'Написать в Telegram', footer: 'Демонстрационный проект', footerLine: 'События проходят. Впечатления остаются.',
    demoTitle: 'Контакты скоро появятся', demoText: 'Это демонстрационный сайт. Номер телефона и точный адрес зала ещё не добавлены.', close: 'Понятно',
    requestTitle: 'Здравствуйте! Хочу обсудить мероприятие.', requestEnd: 'Подтвердите, пожалуйста, доступность даты и условия. Это предварительный расчёт.',
    skip: 'Перейти к содержимому',
  },
  uz: {
    pageTitle: 'Samarkand Grand Hall — Samarqanddagi bayramingiz',
    developerCredit: 'RG Studio tomonidan yaratilgan', navAbout: 'Maskan haqida', navCalc: 'Kalkulyator', contact: 'Bog‘lanish',
    eyebrow: 'Samarqand · Banket zali',
    heroStart: 'Banketlar, to‘ylar va yangi yil korporativlari', heroPlace: 'Samarqandda',
    heroText: 'Tadbiringiz narxini 30 soniyada aniq hisoblang',
    calcCta: 'Narxni hisoblash', heroFoot: 'Samimiy uchrashuvdan katta tantanagacha',
    photoLabel: 'Bu yerda zalingiz surati bo‘ladi', photoMeta: 'Samarkand Grand Hall · Demo tasvir',
    calcEyebrow: 'Mamnuniyat bilan rejalashtiramiz', calcTitle: 'Bayramingiz shu yerdan boshlanadi',
    calcText: 'Tafsilotlarni tanlang — qolganini hisoblab beramiz.',
    eventLabel: 'Tadbir turi', events: { corporate: 'Korporativ', wedding: 'To‘y', birthday: 'Tug‘ilgan kun / Yubiley' },
    guestsLabel: 'Mehmonlar soni', guestUnit: 'mehmon', menuLabel: 'Menyu paketi',
    packages: { base: 'Asosiy', optimal: 'Maqbul', premium: 'Premium' },
    descriptions: { base: 'Sovuq gazaklar, 2 xil salat, 2 xil issiq taom, choy va non.', optimal: 'Kengaytirilgan menyu, osh / shashlik, mevalar va ichimliklar.', premium: 'Mualliflik taqdimoti, dengiz mahsulotlari / go‘sht assortisi, shirinliklar dasturxoni.' },
    perGuest: 'USD / kishi', recommended: 'Tavsiya etamiz', extrasLabel: 'Alohida tafsilotlar',
    extras: { decor: 'Zalni bezatish', sound: 'Ovoz va yoritish', host: 'Tadbir boshlovchisi' },
    optional: 'Ixtiyoriy', dateLabel: 'Istalgan sana', dateHint: 'Keyinroq tanlashingiz mumkin. Bo‘sh sanani menejer tasdiqlaydi.',
    summaryEyebrow: 'Sizning tantanangiz', summaryTitle: 'Barchasi uyg‘un',
    totalLabel: 'Umumiy narx', personLabel: 'Bir kishi uchun', menuSubtotal: 'Menyu', extraSubtotal: 'Qo‘shimcha xizmatlar',
    noExtras: 'Qo‘shimcha xizmatlarsiz', noDate: 'Sana belgilanmagan', datePending: 'Sanani keyinroq tanlaymiz',
    rounded: 'yaxlitlangan', roundedHint: 'Bir kishi uchun narx sentgacha yaxlitlangan.',
    telegram: 'Hisobni Telegramga yuborish', quoteHint: 'Dastlabki hisob. Menyu, sana va yakuniy shartlarni menejer tasdiqlaydi.',
    demoTelegram: 'Demo: Telegram qabul qiluvchisi — @username.',
    aboutEyebrow: 'Maskan haqida', aboutTitle: 'Muhim lahzalar uchun makon',
    aboutText: 'Maskan hikoyangizning bir qismiga aylanganda. Yodda qoladigan uchrashuvlar uchun puxta o‘ylangan makon.',
    capacity: '600 nafargacha mehmon', capacityText: 'Yaqinlaringiz, do‘stlaringiz va butun jamoangiz uchun joy.',
    parking: 'Shaxsiy avtoturargoh', parkingText: 'Har bir mehmon uchun oqshomning qulay boshlanishi.',
    organization: 'To‘liq tashkil etish', organizationText: 'Barcha tafsilotlarni go‘zal bayramga birlashtirishga yordam beramiz.',
    galleryMain: 'Tantanangiz makoni', galleryDetail: 'Har bir tafsilotga e’tibor', placeholder: 'Surat uchun joy',
    contactEyebrow: 'Tanishganimizdan mamnunmiz', contactTitle: 'Bayramingizni muhokama qilamizmi?',
    contactText: 'G‘oyangizni ayting. Birgalikda uning eng yaxshi ifodasini topamiz.',
    addressLabel: 'Manzilimiz', address: 'Samarqand shahri', addressNote: 'Aniq manzil keyinroq qo‘shiladi',
    hoursLabel: 'Demo ish jadvali', hours: 'Har kuni, 10:00–23:00',
    call: 'Qo‘ng‘iroq qilish', write: 'Telegramda yozish', footer: 'Namoyish loyihasi', footerLine: 'Tadbirlar o‘tadi. Taassurotlar qoladi.',
    demoTitle: 'Kontaktlar tez orada qo‘shiladi', demoText: 'Bu namoyish sayti. Zalning telefon raqami va aniq manzili hali qo‘shilmagan.', close: 'Tushunarli',
    requestTitle: 'Assalomu alaykum! Tadbirni muhokama qilmoqchiman.', requestEnd: 'Sananing bo‘shligini va shartlarni tasdiqlang. Bu dastlabki hisob.',
    skip: 'Asosiy mazmunga o‘tish',
  },
};

const STORAGE_KEY = 'grand-hall-quote-v1';
const CONTACTS = { telegram: 'username', phone: null };
let saved;
try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch { /* Storage may be unavailable. */ }
let state = normalizeState(saved && typeof saved === 'object' ? saved : DEFAULT_STATE);
const today = new Date();
const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
if (state.date < minDate) state.date = '';

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
const t = () => COPY[state.lang];
function lookup(key) { return key.split('.').reduce((obj, part) => obj?.[part], t()); }
function persist() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* Calculator remains functional without persistence. */ } }

function updateQuote() {
  const bill = calculate(state);
  const copy = t();
  $('#guest-count').textContent = state.guests;
  $('#guests').value = state.guests;
  $('#guests').setAttribute('aria-valuetext', `${state.guests} ${copy.guestUnit}`);
  $('#guests').style.setProperty('--fill', `${(state.guests - 20) / 580 * 100}%`);
  $('#quote-total').textContent = formatMoney(bill.total);
  $('#quote-person').textContent = formatMoney(bill.perPerson);
  $('#quote-menu').textContent = `${formatMoney(bill.menu)} USD`;
  $('#quote-extras').textContent = `${formatMoney(bill.extras)} USD`;
  $('#quote-selection').textContent = `${copy.events[state.event]} · ${state.guests} ${copy.guestUnit}`;
  $('#quote-package').textContent = `${copy.packages[state.package]} · ${formatMoney(PACKAGES[state.package])} ${copy.perGuest}`;
  $('#quote-date').textContent = state.date ? formatDate(state.date, state.lang) : copy.datePending;
  $('#rounding-hint').hidden = Number.isInteger(bill.perPerson * 100);
  $('#telegram-quote').href = telegramUrl(state, copy, CONTACTS.telegram);
  $('#contact-telegram').href = `https://t.me/${CONTACTS.telegram}`;
  persist();
}

function translate() {
  document.documentElement.lang = state.lang;
  document.title = t().pageTitle;
  $$('[data-i18n]').forEach(el => { const value = lookup(el.dataset.i18n); if (typeof value === 'string') el.textContent = value; });
  $$('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === state.lang)));
  updateQuote();
}

$$('input[name="event"]').forEach(input => { input.checked = input.value === state.event; });
$$('input[name="package"]').forEach(input => { input.checked = input.value === state.package; });
$$('input[name="extra"]').forEach(input => { input.checked = state.extras.includes(input.value); });
$('#date').min = minDate;
$('#date').value = state.date;
$('#calculator-form').addEventListener('submit', event => event.preventDefault());
$('#calculator-form').addEventListener('input', event => {
  const input = event.target;
  if (input.name === 'event') state.event = input.value;
  if (input.name === 'guests') state.guests = Number(input.value);
  if (input.name === 'package') state.package = input.value;
  if (input.name === 'extra') state.extras = [...$$('input[name="extra"]:checked')].map(el => el.value);
  if (input.name === 'date') {
    if (input.value && !input.checkValidity()) return;
    state.date = input.value;
  }
  updateQuote();
});
$$('[data-lang]').forEach(button => button.addEventListener('click', () => { state.lang = button.dataset.lang; translate(); }));
$('#call-button').addEventListener('click', () => {
  if (CONTACTS.phone) window.location.href = `tel:${CONTACTS.phone}`;
  else $('#contact-dialog').showModal();
});
$('#dialog-close').addEventListener('click', () => $('#contact-dialog').close());
$('#contact-dialog').addEventListener('click', event => { if (event.target === event.currentTarget) event.currentTarget.close(); });
$('#telegram-quote').addEventListener('click', event => {
  if (!$('#date').checkValidity()) {
    event.preventDefault();
    $('#date').reportValidity();
  }
});
translate();
