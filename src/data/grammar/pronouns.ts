import { cell, type GrammarSection, type GrammarTable, type GrammarTone, type GrammarCell } from './types';

interface PronounRow {
  person: string;
  tone: GrammarTone;
  subject: GrammarCell;
  object: GrammarCell;
  determiner: GrammarCell;
  possessive: GrammarCell;
  reflexive: GrammarCell;
}

// One source for both tables. IPA uses common British citation forms.
const pronouns: PronounRow[] = [
  {
    person: '1 лицо · ед. ч.', tone: 'blue',
    subject: cell('I', 'я', 'aɪ'), object: cell('me', 'меня, мне, мной', 'miː'),
    determiner: cell('my', 'мой', 'maɪ'), possessive: cell('mine', 'мой', 'maɪn'),
    reflexive: cell('myself', 'себя, себе; я сам(а)', 'maɪˈself'),
  },
  {
    person: '2 лицо · ед. ч.', tone: 'green',
    subject: cell('you', 'ты', 'juː'), object: cell('you', 'тебя, тебе, тобой', 'juː'),
    determiner: cell('your', 'твой', 'jɔː'), possessive: cell('yours', 'твой', 'jɔːz'),
    reflexive: cell('yourself', 'себя; ты сам(а)', 'jɔːˈself'),
  },
  {
    person: '3 лицо · ед. ч.', tone: 'gold',
    subject: cell('he', 'он', 'hiː'), object: cell('him', 'его, ему, им', 'hɪm'),
    determiner: cell('his', 'его', 'hɪz'), possessive: cell('his', 'его', 'hɪz'),
    reflexive: cell('himself', 'себя; он сам', 'hɪmˈself'),
  },
  {
    person: '3 лицо · ед. ч.', tone: 'gold',
    subject: cell('she', 'она', 'ʃiː'), object: cell('her', 'её, ей', 'hɜː'),
    determiner: cell('her', 'её', 'hɜː'), possessive: cell('hers', 'её', 'hɜːz'),
    reflexive: cell('herself', 'себя; она сама', 'hɜːˈself'),
  },
  {
    person: '3 лицо · ед. ч.', tone: 'gold',
    subject: cell('it', 'оно, это', 'ɪt'), object: cell('it', 'его, ему, её, ей, это', 'ɪt'),
    determiner: cell('its', 'его, её', 'ɪts'), possessive: cell('—', 'обычно нет отдельной формы'),
    reflexive: cell('itself', 'себя; само', 'ɪtˈself'),
  },
  {
    person: '1 лицо · мн. ч.', tone: 'blue',
    subject: cell('we', 'мы', 'wiː'), object: cell('us', 'нас, нам, нами', 'ʌs'),
    determiner: cell('our', 'наш', 'aʊə'), possessive: cell('ours', 'наш', 'aʊəz'),
    reflexive: cell('ourselves', 'себя; мы сами', 'aʊəˈselvz'),
  },
  {
    person: '2 лицо · мн. ч.', tone: 'green',
    subject: cell('you', 'вы', 'juː'), object: cell('you', 'вас, вам, вами', 'juː'),
    determiner: cell('your', 'ваш', 'jɔː'), possessive: cell('yours', 'ваш', 'jɔːz'),
    reflexive: cell('yourselves', 'себя; вы сами', 'jɔːˈselvz'),
  },
  {
    person: '3 лицо · мн. ч.', tone: 'violet',
    subject: cell('they', 'они', 'ðeɪ'), object: cell('them', 'их, им, ими', 'ðem'),
    determiner: cell('their', 'их', 'ðeə'), possessive: cell('theirs', 'их', 'ðeəz'),
    reflexive: cell('themselves', 'себя; они сами', 'ðəmˈselvz'),
  },
];

const personalTable: GrammarTable = {
  title: 'Личные местоимения: кто выполняет действие и на кого оно направлено',
  compact: true,
  columns: [
    { title: 'Лицо и число' },
    { title: 'Кто? Что?', subtitle: 'Subject · именительная форма', tone: 'blue' },
    { title: 'Кого? Кому? Кем?', subtitle: 'Object · объектная форма', tone: 'green' },
  ],
  rows: pronouns.map(({ person, tone, subject, object }) => ({ tone, cells: [person, subject, object] })),
  note: '1 лицо — говорящий (я/мы), 2 лицо — собеседник (ты/вы), 3 лицо — тот, о ком говорят. Английское you одинаково для «ты» и «вы». They/them также употребляют об одном человеке, когда пол неизвестен или человек выбирает эти местоимения.',
};

const allFormsTable: GrammarTable = {
  title: 'Все основные формы: личные, притяжательные и возвратные',
  columns: [
    { title: 'Кто?', subtitle: 'Личное · subject', tone: 'blue' },
    { title: 'Кого? Кому?', subtitle: 'Личное · object', tone: 'blue' },
    { title: 'Чей? + предмет', subtitle: 'Possessive determiner', tone: 'green' },
    { title: 'Чей? без предмета', subtitle: 'Possessive pronoun', tone: 'green' },
    { title: 'Себя / сам', subtitle: 'Reflexive', tone: 'violet' },
  ],
  rows: pronouns.map(({ subject, object, determiner, possessive, reflexive, tone }) => ({
    tone, cells: [subject, object, determiner, possessive, reflexive],
  })),
  note: 'Произношение дано в IPA (международной фонетической транскрипции). You повторяется для «ты» и «вы», потому что возвратные формы различаются: yourself и yourselves. Its обычно употребляется перед существительным (its name), а не самостоятельно. It’s = it is или it has; это не притяжательная форма.',
};

export const pronounSections: GrammarSection[] = [
  {
    title: '1. Личные местоимения',
    blocks: [
      { kind: 'text', text: 'Подлежащее — тот, кто выполняет действие: I test the app. Дополнение — тот, на кого направлено действие: She helps me. Объектная форма также нужна после предлога: with me, for him, to them.' },
      { kind: 'table', table: personalTable },
      { kind: 'examples', items: [
        { en: 'I know her. She knows me.', ru: 'Я знаю её. Она знает меня.' },
        { en: 'Send the report to us.', ru: 'Отправь отчёт нам.' },
        { en: 'It works.', ru: 'Это работает (например, приложение).' },
      ] },
    ],
  },
  {
    title: '2. Притяжательные и возвратные формы',
    blocks: [
      { kind: 'text', text: 'My, your, his, her, its, our, their ставим перед названием предмета: my laptop. Mine, yours, his, hers, ours, theirs заменяют уже названный предмет: This laptop is mine. Возвратная форма нужна, если действие возвращается к тому же человеку или предмету, либо чтобы подчеркнуть «сам».' },
      { kind: 'rule', text: 'my + report = мой отчёт · the report is mine = отчёт мой · I checked it myself = я проверил(а) это сам(а)' },
      { kind: 'table', table: allFormsTable },
      { kind: 'examples', items: [
        { en: 'Her test passed. The result is hers.', ru: 'Её тест прошёл. Результат принадлежит ей.' },
        { en: 'He introduced himself.', ru: 'Он представился (буквально: представил себя).' },
        { en: 'We fixed the bug ourselves.', ru: 'Мы исправили ошибку сами.' },
        { en: 'They did it themselves.', ru: 'Они сделали это сами.' },
      ] },
      { kind: 'checks', items: [
        { question: 'Подставь форму: She sent the file to ___ (I / me).', answer: 'me — после to нужна объектная форма.' },
        { question: 'Это мой отчёт: This is ___ report (my / mine).', answer: 'my — перед существительным report.' },
        { question: 'Этот отчёт мой: This report is ___ (my / mine).', answer: 'mine — существительное уже названо.' },
        { question: 'Мы сделали это сами: We did it ___.', answer: 'ourselves — форма для we.' },
        { question: 'У приложения есть своё имя: The app has ___ own name (its / it’s).', answer: 'its — показывает принадлежность; апостроф не нужен.' },
      ] },
    ],
  },
];
