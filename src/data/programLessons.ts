import lessonSource from '../components/lessons_programm/lesson.txt?raw';
import type { Lesson } from './lessons';
import { getLessonExplanation } from './lessonExplanations';
import { pronounSections } from './grammar/pronouns';
import { prepositionSections } from './grammar/prepositions';
import { comparisonAndVerbSections } from './grammar/comparisonAndVerbs';
import { nounSections } from './grammar/nouns';
import { partsOfSpeechSections } from './grammar/partsOfSpeech';
import { articleSections, existenceSections, auxiliarySections } from './grammar/foundation';

const sectionHeading = /^(Шаг\s+\d+\..+|Тема:.+|Длительные времена.+|Модальные глаголы.+|Модальные слова.+|Условное предложение.+|Глаголы состояния.+|Глаголы действия.+|Глаголы речи.+|Глаголы конструкции.+|Глаголы герундия.+)/;
const accents = ['coral', 'blue', 'gold', 'mint', 'violet'];

const parseProgram = (source: string) => {
  const sections: { title: string; content: string }[] = [];
  let current: { title: string; content: string } | null = null;

  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.trimEnd();
    const heading = line.trim().match(sectionHeading);
    if (heading) {
      if (current) sections.push(current);
      current = { title: heading[1].trim(), content: '' };
    } else if (current) {
      current.content += `${line}\n`;
    }
  }

  if (current) sections.push(current);
  return sections.filter((section) => section.content.trim());
};

const getLevel = (content: string): string => {
  if (/B2|Upper-Intermediate|продвинут/i.test(content)) return 'B2';
  if (/B1|Intermediate|Perfect|условн|Reported/i.test(content)) return 'B1';
  if (/A2|Continuous|модальн|пассив/i.test(content)) return 'A2';
  return 'A1';
};

const alphabetSpeech: Record<string, string> = {
  A: 'ay', B: 'bee', C: 'see', D: 'dee', E: 'ee', F: 'ef', G: 'gee', H: 'aitch',
  I: 'eye', J: 'jay', K: 'kay', L: 'el', M: 'em', N: 'en', O: 'oh', P: 'pee',
  Q: 'cue', R: 'ar', S: 'ess', T: 'tee', U: 'you', V: 'vee', W: 'double you',
  X: 'ex', Y: 'why', Z: 'zed',
};

const getAudioItems = (content: string, title: string) => {
  if (title.startsWith('Шаг 1')) return content.split(/\r?\n/).flatMap((line) => {
    const match = line.trim().match(/^([A-Z][a-z])\s+\[([^\]]+)\]\s+—\s*\(([^()]*)\)/);
    return match ? [{ label: match[1], text: alphabetSpeech[match[1][0]] || match[1][0], phonetic: match[3] }] : [];
  }).slice(0, 26);
  if (title.startsWith('Шаг 2')) return [
    { label: 'make', text: 'make', phonetic: 'мейк' }, { label: 'hide', text: 'hide', phonetic: 'хайд' },
    { label: 'go', text: 'go', phonetic: 'гоу' }, { label: 'cat', text: 'cat', phonetic: 'кэт' },
    { label: 'pen', text: 'pen', phonetic: 'пен' }, { label: 'sit', text: 'sit', phonetic: 'сит' },
    { label: 'ship', text: 'ship', phonetic: 'шип' }, { label: 'chess', text: 'chess', phonetic: 'чес' },
    { label: 'this', text: 'this', phonetic: 'зис' }, { label: 'think', text: 'think', phonetic: 'финк' },
  ];
  return content.split(/\r?\n/).flatMap((line) => {
  const match = line.trim().match(/^(?:\d+\.\s*)?(.+?)\s+\[([^\]]+)\]\s+—\s*(?:.*?\s+)?\(([^()]*)\)\s*$/);
  if (!match || match[1].includes(':') || match[1].includes('→') || match[1].includes('/')) return [];
  const text = match[1].replace(/^[-•]\s*/, '').trim();
  return [{ label: text, text, phonetic: match[3] }];
  }).slice(0, 24);
};

const getDisplayTitle = (title: string) => {
  if (title.startsWith('Шаг 1.')) return 'Английский алфавит';
  if (title.startsWith('Шаг 3.')) return 'Первые слова и фразы';
  if (title.startsWith('Шаг 4.')) return 'Времена Simple';
  if (title.startsWith('Шаг 6.')) return 'Базовый словарь';
  if (title.startsWith('Модальные глаголы')) return 'Модальные глаголы';
  if (title.startsWith('Условное предложение')) return 'Условные предложения';
  if (title.startsWith('Тема: Части речи')) return 'Части речи';
  if (title.startsWith('Тема: Времена группы')) return title.replace('Тема: Времена группы', 'Времена').replace(' (Present, Past, Future)', '');
  if (title.startsWith('Длительные времена')) return 'Введение в Continuous';
  return title.replace(/^Шаг \d+\.\s*/, '').replace(/^Тема:\s*/, '');
};

const parsedLessons: Lesson[] = parseProgram(lessonSource).map((section, index) => ({
  id: index + 1,
  title: getDisplayTitle(section.title),
  ...getLessonExplanation(section.title),
  level: getLevel(`${section.title} ${section.content}`),
  duration: section.title.startsWith('Тема: Части речи') ? '25 мин' : `${Math.max(12, Math.min(35, Math.round(section.content.length / 180)))} мин`,
  accent: accents[index % accents.length],
  module: index < 6 ? 'Старт · программа' : index < 11 ? 'Грамматический фундамент' : 'Продвинутые конструкции',
  audioItems: getAudioItems(section.content, section.title),
  ...(section.title.startsWith('Тема: Части речи')
    ? { grammarSections: partsOfSpeechSections }
    : { programContent: section.content.trim() }),
}));

const pronounsLesson: Lesson = {
  id: 4,
  title: 'Местоимения',
  caption: 'Личные, притяжательные и возвратные формы',
  level: 'A1',
  duration: '25 мин',
  accent: 'blue',
  module: 'Старт · программа',
  explanation: 'Местоимение заменяет название человека или предмета, чтобы не повторять его. Как в русском «я — меня — мой — себя», в английском форма зависит от роли: I — кто действует, me — кого или кому, my/mine — чей, myself — себя или сам.',
  formula: 'I → me → my → mine → myself',
  grammarSections: pronounSections,
  examples: [{ en: 'She helps me. They know us.', ru: 'Она помогает мне. Они знают нас.' }],
  practice: 'Составь по одному предложению с I, he, she, we и they, затем составь фразы с me, him, her, us, them.',
  tip: 'Когда действие направлено на человека, используй me/him/her/us/them: help me — помоги мне.',
  check: { question: 'Как сказать «Она знает меня»?', answer: 'She knows me.' },
  audioItems: [
    { label: 'I', text: 'I', phonetic: 'ай' }, { label: 'you', text: 'you', phonetic: 'ю' },
    { label: 'he', text: 'he', phonetic: 'хи' }, { label: 'she', text: 'she', phonetic: 'ши' },
    { label: 'it', text: 'it', phonetic: 'ит' }, { label: 'we', text: 'we', phonetic: 'уи' },
    { label: 'they', text: 'they', phonetic: 'зэй' }, { label: 'me', text: 'me', phonetic: 'ми' },
    { label: 'him', text: 'him', phonetic: 'хим' }, { label: 'her', text: 'her', phonetic: 'хёр' },
    { label: 'us', text: 'us', phonetic: 'ас' }, { label: 'them', text: 'them', phonetic: 'зэм' },
  ],
  programContent: `Личные местоимения (Subject Pronouns)\nI [aɪ] — я (ай)\nyou [juː] — ты / вы (ю)\nhe [hiː] — он (хи)\nshe [ʃiː] — она (ши)\nit [ɪt] — оно / это (ит)\nwe [wiː] — мы (уи)\nthey [ðeɪ] — они (зэй)\n\nОбъектные формы (Object Pronouns)\nme [miː] — меня / мне (ми)\nyou [juː] — тебя / вам (ю)\nhim [hɪm] — его / ему (хим)\nher [hɜː(r)] — её / ей (хёр)\nus [ʌs] — нас / нам (ас)\nthem [ðem] — их / им (зэм)\n\nПримеры\nShe helps me. [ʃiː helps miː] — Она помогает мне (ши хэлпс ми).\nThey know us. [ðeɪ nəʊ ʌs] — Они знают нас (зэй ноу ас).`,
};



const foundationLessons: Lesson[] = [
  {
    id: 100,
    grammarSections: articleSections,
    title: 'Артикли a / an / the',
    caption: 'Как сказать «какой-то» и «конкретный»',
    level: 'A1',
    duration: '18 мин',
    accent: 'gold',
    module: 'Старт · программа',
    explanation: 'Артикль — маленькое слово перед названием предмета. В русском его нет: a/an означает «какой-то один», the — «этот, конкретный». Ставь a/an только перед одним исчисляемым предметом, the — когда понятно, о чём речь.',
    formula: 'a + согласный звук · an + гласный звук · the + конкретный предмет',
    examples: [
      { en: 'I need a laptop.', ru: 'Мне нужен ноутбук (любой подходящий).' },
      { en: 'The laptop is on the desk.', ru: 'Этот ноутбук на столе (конкретный).' },
    ],
    practice: 'Вставь a, an или the в десять простых предложений о работе и доме.',
    tip: 'Выбирай a/an по звуку, а не по букве: an hour, но a university. A/an не ставят перед множественным числом и неисчисляемыми словами.',
    check: { question: 'Как сказать «одно приложение»?', answer: 'an app — app начинается с гласного звука.' },
  },
  {
    id: 101,
    grammarSections: nounSections,
    title: 'Множественное число и countable / uncountable',
    caption: 'Один предмет, несколько предметов и неисчисляемые слова',
    level: 'A1',
    duration: '30 мин',
    accent: 'blue',
    module: 'Старт · программа',
    explanation: 'Исчисляемое можно посчитать по одному: one flower, two flowers — один цветок, два цветка. Неисчисляемое называем как массу или понятие: water, information; без a/an и обычно без -s. Считай стаканы воды, а не воду: two glasses of water. Для количества выбирай many или much.',
    formula: 'a flower → two flowers · many flowers · much water · a lot of flowers / water',
    examples: [
      { en: 'I have two test cases.', ru: 'У меня два тест-кейса.' },
      { en: 'We need more information.', ru: 'Нам нужно больше информации.' },
    ],
    practice: 'Раздели слова на две группы: flower, water, advice, bug, equipment, book, milk, test. Затем составь предложения с many, much, some и a lot of.',
    tip: 'Не говори informations или advices. Используй some information / a piece of advice.',
    check: { question: 'Как сказать «три теста и немного информации»?', answer: 'three tests and some information — tests во множественном числе, information без -s.' },
  },
  {
    id: 102,
    grammarSections: existenceSections,
    title: 'There is / There are и have / has',
    caption: 'Как сказать, что что-то существует или принадлежит кому-то',
    level: 'A1',
    duration: '18 мин',
    accent: 'mint',
    module: 'Старт · программа',
    explanation: 'There is/are — способ сказать «где-то что-то есть». There is a book — есть книга; there are two books — есть две книги. Have/has — «у кого-то есть»: I have a book. Выбирай первое для наличия в месте, второе для принадлежности.',
    formula: 'There is + one · There are + many · I/you/we/they have · he/she/it has',
    examples: [
      { en: 'There is a problem in production.', ru: 'В продакшене есть проблема.' },
      { en: 'Does she have access?', ru: 'У неё есть доступ?' },
    ],
    practice: 'Опиши рабочий стол и тестовый проект через there is/are и have/has.',
    tip: 'There is = «есть/находится», have = «имеет/у кого-то есть».',
    check: { question: 'Как сказать «В приложении три бага»?', answer: 'There are three bugs in the app.' },
  },
  {
    id: 103,
    grammarSections: auxiliarySections,
    title: 'Вопросы, отрицания и вспомогательные глаголы',
    caption: 'Do, does, did, be, have и will',
    level: 'A1',
    duration: '22 мин',
    accent: 'violet',
    module: 'Старт · программа',
    explanation: 'В английском для вопросов и отрицаний часто нужны слова-помощники, которых нет в русском. Do/does/did помогают обычному глаголу, а be, have (в Perfect), will и модальные глаголы сами выполняют эту роль. Для вопроса переставь помощник перед «кто», для отрицания добавь not.',
    formula: 'Do/Does + V1 · Did + V1 · Be + subject · Have/Has + V3 · Will + V1',
    examples: [
      { en: 'Did you test the fix?', ru: 'Ты протестировал исправление?' },
      { en: 'Have you finished the report?', ru: 'Ты закончил отчёт?' },
    ],
    practice: 'Преврати десять утверждений в вопросы и отрицания.',
    tip: 'Если в предложении уже есть am/is/are/was/were, do/does/did не добавляем.',
    check: { question: 'Построй вопрос: She works here.', answer: 'Does she work here?' },
  },
  {
    id: 104,
    title: 'Предлоги, сравнение и частые неправильные глаголы',
    caption: 'IN / ON / AT, движение, степени сравнения, 30 глаголов',
    level: 'A2',
    duration: '45 мин',
    accent: 'coral',
    module: 'Грамматический фундамент',
    explanation: 'Предлоги — маленькие слова, которые показывают где, когда, куда или с чем связано действие: in the room — в комнате, on Monday — в понедельник. Степени сравнения помогают сказать «быстрее» и «самый быстрый». Неправильные глаголы меняют форму в прошлом не по обычному правилу: go → went.',
    formula: 'IN — период/внутри · ON — день/поверхность · AT — точка/момент',
    grammarSections: [...prepositionSections, ...comparisonAndVerbSections],
    examples: [
      { en: 'This tool is more reliable than the old one.', ru: 'Этот инструмент надёжнее старого.' },
      { en: 'I am responsible for regression testing.', ru: 'Я отвечаю за регрессионное тестирование.' },
    ],
    practice: 'Выполни задания в пяти разделах. Затем выбери 10 неправильных глаголов и составь с ними предложения в Present Simple, Past Simple и Present Perfect.',
    tip: 'Учи предлог вместе со словом: depend on, look for, listen to, wait for.',
    check: { question: 'Как сказать «быстрее, чем»?', answer: 'faster than.' },
  },
];

export const programLessons: Lesson[] = [...parsedLessons.slice(0, 3), pronounsLesson, ...foundationLessons, ...parsedLessons.slice(3)].map((lesson, index) => ({ ...lesson, id: index + 1 }));