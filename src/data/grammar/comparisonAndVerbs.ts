import { cell, type GrammarSection, type GrammarTable, type GrammarValue } from './types';

const table = (title: string, headers: string[], rows: GrammarValue[][], note?: string): GrammarTable => ({
  title, columns: headers.map((title) => ({ title })), rows: rows.map((cells) => ({ cells })), note,
});

const comparisonTable = table('Степени сравнения: обычная → сравнительная → превосходная', ['Правило', 'Обычная', 'Сравнительная', 'Превосходная'], [
  ['Короткое слово: -er / -est', cell('fast', 'быстрый'), cell('faster', 'быстрее'), cell('the fastest', 'самый быстрый')],
  ['На -e: + r / st', 'large', 'larger', 'the largest'],
  ['Краткая гласная + согласная: удвоение в подходящих словах', 'big', 'bigger', 'the biggest'],
  ['Согласная + y: y → i', 'easy', 'easier', 'the easiest'],
  ['Длинное слово: more / most', 'reliable', 'more reliable', 'the most reliable'],
  ['Исключение', 'good', 'better', 'the best'],
  ['Исключение', 'bad', 'worse', 'the worst'],
  ['Исключение', 'far', 'farther / further', 'the farthest / furthest'],
], 'Большинство односложных прилагательных принимает -er/-est. Некоторые двусложные тоже принимают эти окончания (simple → simpler), другие используют more/most. Не добавляй more одновременно с -er: more faster — неверно.');

const verbs = [
  ['be', 'was / were', 'been', 'быть'],
  ['become', 'became', 'become', 'становиться'],
  ['begin', 'began', 'begun', 'начинать'],
  ['break', 'broke', 'broken', 'ломать'],
  ['bring', 'brought', 'brought', 'приносить'],
  ['build', 'built', 'built', 'строить, собирать'],
  ['buy', 'bought', 'bought', 'покупать'],
  ['come', 'came', 'come', 'приходить'],
  ['do', 'did', 'done', 'делать'],
  ['find', 'found', 'found', 'находить'],
  ['get', 'got', 'got / gotten', 'получать'],
  ['give', 'gave', 'given', 'давать'],
  ['go', 'went', 'gone', 'идти'],
  ['have', 'had', 'had', 'иметь'],
  ['know', 'knew', 'known', 'знать'],
  ['leave', 'left', 'left', 'уходить, оставлять'],
  ['make', 'made', 'made', 'делать, создавать'],
  ['meet', 'met', 'met', 'встречать'],
  ['put', 'put', 'put', 'класть'],
  ['read', 'read', 'read', 'читать'],
  ['run', 'ran', 'run', 'запускать, бежать'],
  ['say', 'said', 'said', 'говорить'],
  ['see', 'saw', 'seen', 'видеть'],
  ['send', 'sent', 'sent', 'отправлять'],
  ['set', 'set', 'set', 'устанавливать'],
  ['speak', 'spoke', 'spoken', 'говорить'],
  ['take', 'took', 'taken', 'брать'],
  ['tell', 'told', 'told', 'рассказывать, говорить'],
  ['think', 'thought', 'thought', 'думать'],
  ['write', 'wrote', 'written', 'писать'],
];

export const comparisonAndVerbSections: GrammarSection[] = [
  {
    title: '4. Сравнение прилагательных и наречий',
    blocks: [
      { kind: 'text', text: 'Обычная форма описывает качество: fast (быстрый). Сравнительная показывает, что качество выражено сильнее у одного объекта: faster than (быстрее, чем). Превосходная выделяет самый быстрый объект в группе: the fastest (самый быстрый).' },
      { kind: 'table', table: comparisonTable },
      { kind: 'rule', text: 'A is faster than B · A is more reliable than B · A is the most reliable tool · A is as fast as B (такой же быстрый) · A is not as fast as B (не такой быстрый) · less reliable (менее надёжный)' },
      { kind: 'text', text: 'С наречиями сравниваем способ действия: run faster (работает быстрее), test more carefully (тестирует внимательнее). Запомни исключения: well → better → best; badly → worse → worst.' },
      { kind: 'examples', items: [
        { en: 'The new API is faster than the old one.', ru: 'Новый API быстрее старого.' },
        { en: 'This is the most reliable tool.', ru: 'Это самый надёжный инструмент.' },
        { en: 'The second build is as stable as the first.', ru: 'Вторая сборка такая же стабильная, как первая.' },
        { en: 'This version works better.', ru: 'Эта версия работает лучше.' },
      ] },
      { kind: 'checks', items: [
        { question: 'Скажи «Новый тест проще старого»: The new test is ___ than the old one. (easy)', answer: 'easier — после согласной y меняется на i, затем -er.' },
        { question: 'Выбери: the most reliable или the reliablest?', answer: 'the most reliable — длинное прилагательное.' },
        { question: 'Сравнительная форма good?', answer: 'better — исключение.' },
      ] },
    ],
  },
  {
    title: '5. Частые неправильные глаголы',
    blocks: [
      { kind: 'text', text: 'У обычного глагола test прошедшая и третья формы образуются через -ed: test → tested → tested. У неправильных глаголов формы нужно запомнить. V1 — начальная (I write). V2 — Past Simple (I wrote yesterday). V3 — причастие прошедшего времени: с have/has в Perfect (I have written), а также с be в пассивном залоге (It was written).' },
      { kind: 'rule', text: 'V1: write (начальная) · V2: wrote (прошедшее) · V3: written (с have/has/had или в пассивном залоге)' },
      { kind: 'table', table: table('30 частых неправильных глаголов', ['V1 — основа', 'V2 — Past Simple', 'V3 — Past Participle', 'Перевод'], verbs, 'Read: V1 произносится /riːd/, V2 и V3 — /red/, хотя написание одинаковое. Gotten — распространённая американская форма V3 глагола get; got — обычная британская. Was — для I/he/she/it, were — для you/we/they в Past Simple.') },
      { kind: 'examples', items: [
        { en: 'I find bugs every day.', ru: 'Я нахожу баги каждый день (V1).' },
        { en: 'I found a bug yesterday.', ru: 'Вчера я нашёл/нашла баг (V2).' },
        { en: 'I have found a bug.', ru: 'Я нашёл/нашла баг (V3: уже есть результат).' },
        { en: 'Did you write the report?', ru: 'Ты написал(а) отчёт? После did используем V1.' },
        { en: 'The report was written yesterday.', ru: 'Отчёт был написан вчера (V3 в пассивном залоге).' },
      ] },
      { kind: 'checks', items: [
        { question: 'I ___ (send) the report yesterday.', answer: 'sent — V2, законченное действие в прошлом.' },
        { question: 'I have ___ (write) the test cases.', answer: 'written — V3 после have.' },
        { question: 'Did you ___ (go) to work?', answer: 'go — после did нужна начальная форма, не went.' },
        { question: 'The build was ___ (break) by the change.', answer: 'broken — V3 в пассивном залоге.' },
      ] },
    ],
  },
];
