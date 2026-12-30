import { cell, type GrammarSection, type GrammarTable } from './types';

const parts: GrammarTable = {
  title: 'Части речи: что обозначают и как распознать',
  columns: [
    { title: 'Часть речи', tone: 'blue' },
    { title: 'Роль и вопрос' },
    { title: 'Примеры', tone: 'green' },
  ],
  rows: [
    { tone: 'blue', cells: [cell('Noun', 'Существительное', 'naʊn'), 'Называет человека, предмет, место или понятие. Кто? Что?', cell('tester, cat, city, art', 'тестировщик, кошка, город, искусство')] },
    { tone: 'blue', cells: [cell('Pronoun', 'Местоимение', 'ˈprəʊnaʊn'), 'Заменяет существительное: кто? кого? кому?', cell('I, he, they, me', 'я, он, они, меня')] },
    { tone: 'coral', cells: [cell('Verb', 'Глагол', 'vɜːb'), 'Действие или состояние. Что делать? Что происходит?', cell('draw, create, be, test', 'рисовать, создавать, быть, проверять')] },
    { tone: 'green', cells: [cell('Adjective', 'Прилагательное', 'ˈædʒɪktɪv'), 'Описывает существительное. Какой?', cell('bright, beautiful, new', 'яркий, красивый, новый')] },
    { tone: 'green', cells: [cell('Adverb', 'Наречие', 'ˈædvɜːb'), 'Уточняет действие, признак или другое наречие. Как? Когда? Где?', cell('quickly, well, today', 'быстро, хорошо, сегодня')] },
    { tone: 'gold', cells: [cell('Preposition', 'Предлог', 'ˌprepəˈzɪʃən'), 'Показывает связь: место, время, направление и т. д.', cell('in, on, at, to', 'в, на, у, к')] },
    { tone: 'gold', cells: [cell('Conjunction', 'Союз', 'kənˈdʒʌŋkʃən'), 'Соединяет слова и части предложения.', cell('and, but, because', 'и, но, потому что')] },
    { tone: 'violet', cells: [cell('Determiner / Article', 'Определитель / артикль', 'dɪˈtɜːmɪnə / ˈɑːtɪkəl'), 'Уточняет, о каком предмете речь и сколько их. Артикль — один из видов определителей.', cell('a, an, the, this, my, some', 'какой-то, конкретный, этот, мой, некоторое количество')] },
    { tone: 'violet', cells: [cell('Interjection', 'Междометие', 'ˌɪntəˈdʒekʃən'), 'Передаёт эмоцию или реакцию.', cell('Oh! Wow! Ouch!', 'Ох! Ух ты! Ай!')] },
  ],
  note: 'В традиционной классификации выделяют восемь основных частей речи, включая междометие; артикли часто изучают отдельно, поскольку в русском их нет. Современные учебники выделяют определители (в том числе артикли) как отдельную группу.',
};

const analysis: GrammarTable = {
  title: 'Разбор предложения по словам',
  columns: [{ title: 'Слово' }, { title: 'Часть речи' }, { title: 'Почему?' }],
  rows: [
    { tone: 'violet', cells: ['A', 'артикль', 'один, не конкретный'] },
    { tone: 'green', cells: ['careful', 'прилагательное', 'какой тестировщик? внимательный'] },
    { tone: 'blue', cells: ['tester', 'существительное', 'кто? тестировщик'] },
    { tone: 'coral', cells: ['checks', 'глагол', 'что делает? проверяет'] },
    { tone: 'violet', cells: ['the', 'артикль', 'конкретное приложение'] },
    { tone: 'blue', cells: ['app', 'существительное', 'что? приложение'] },
    { tone: 'green', cells: ['quickly', 'наречие', 'как проверяет? быстро'] },
    { tone: 'gold', cells: ['in', 'предлог', 'где? в офисе'] },
    { tone: 'violet', cells: ['the', 'артикль', 'конкретный офис'] },
    { tone: 'blue', cells: ['office', 'существительное', 'где? в офисе — office называет место'] },
  ],
};

export const partsOfSpeechSections: GrammarSection[] = [
  {
    title: '1. Что такое части речи',
    blocks: [
      { kind: 'text', text: 'Часть речи показывает, какую роль слово выполняет. Как и в русском, слова называют предметы, действия, признаки или связывают другие слова. Чтобы составить предложение, важно понять эту роль.' },
      { kind: 'table', table: parts },
    ],
  },
  {
    title: '2. Как собрать предложение',
    blocks: [
      { kind: 'rule', text: 'Кто? + что делает? + что? + как? + где?' },
      { kind: 'examples', items: [
        { en: 'A careful tester checks the app quickly in the office.', ru: 'Внимательный тестировщик быстро проверяет приложение в офисе.' },
        { en: 'She draws a bright picture because she likes art.', ru: 'Она рисует яркую картину, потому что любит искусство.' },
      ] },
      { kind: 'table', table: analysis },
    ],
  },
  {
    title: '3. Важные отличия от русского',
    blocks: [
      { kind: 'list', items: [
        'Прилагательное обычно стоит перед существительным: a beautiful picture. Оно не меняется по роду и числу: a new app, new apps.',
        'Наречие описывает действие: She works quickly. Прилагательное описывает предмет: a quick response.',
        'Артикль выбираем по смыслу и звуку: a book, an apple, the book. Перед гласным звуком — an, не обязательно перед гласной буквой.',
        'Одна форма может быть разной частью речи: a test — тест (существительное), to test — проверять (глагол).',
      ] },
      { kind: 'examples', items: [
        { en: 'The picture is bright.', ru: 'Картина яркая.' },
        { en: 'She creates art in a room.', ru: 'Она создаёт искусство в комнате.' },
        { en: 'I like this color, but he prefers that one.', ru: 'Мне нравится этот цвет, но он предпочитает тот.' },
      ] },
      { kind: 'checks', items: [
        { question: 'Какая часть речи у beautiful в a beautiful picture?', answer: 'Прилагательное: описывает картину.' },
        { question: 'Какая часть речи у quickly в She works quickly?', answer: 'Наречие: показывает, как она работает.' },
        { question: 'Что такое because в предложении I work because I like my job?', answer: 'Союз: соединяет две части предложения.' },
        { question: 'Чем различаются a test и to test?', answer: 'A test — существительное «тест», to test — глагол «проверять».' },
      ] },
    ],
  },
];
