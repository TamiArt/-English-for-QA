import { cell, type GrammarSection, type GrammarTable } from './types';

const countability: GrammarTable = {
  title: 'Исчисляемые и неисчисляемые: как выбрать форму',
  columns: [
    { title: 'Countable · исчисляемые', tone: 'blue' },
    { title: 'Uncountable · неисчисляемые', tone: 'green' },
  ],
  rows: [
    { cells: ['Можно считать по одному: один цветок, два цветка.', 'Считаем количество вещества или измеряем его: вода, сахар, информация.'] },
    { cells: [cell('a flower / two flowers', 'один цветок / два цветка'), cell('water / some water', 'вода / немного воды')] },
    { cells: [cell('a few flowers / many flowers', 'несколько / много цветков'), cell('a little water / much water', 'немного / много воды')] },
    { cells: [cell('There are many flowers in the room.', 'В комнате много цветов.'), cell('There is some water in the cup.', 'В чашке есть немного воды.')] },
    { cells: [cell('There are a lot of flowers in the room.', 'В комнате много цветов.'), cell('There is a lot of water in the cup.', 'В чашке много воды.')] },
    { cells: [cell('There are no flowers in the room.', 'В комнате нет цветов.'), cell('There is no water in the cup.', 'В чашке нет воды.')] },
    { cells: [cell('How many flowers?', 'Сколько цветков?'), cell('How much water?', 'Сколько воды?')] },
  ],
  note: 'Many и much означают «много»; much чаще встречается в вопросах и отрицаниях. A lot of и some подходят для обеих групп (some flowers / some water).',
};

const plural: GrammarTable = {
  title: 'Как образуется множественное число',
  columns: [{ title: 'Правило' }, { title: 'Примеры' }],
  rows: [
    { cells: ['Обычно прибавляем -s', 'book → books · test → tests'] },
    { cells: ['После -s, -ss, -sh, -ch, -x, -z обычно -es', 'bus → buses · box → boxes · watch → watches'] },
    { cells: ['Согласная + y: y → -ies', 'city → cities · story → stories'] },
    { cells: ['Гласная + y: прибавляем -s', 'day → days · key → keys'] },
    { cells: ['Некоторые -f / -fe → -ves', 'leaf → leaves · knife → knives; но roof → roofs'] },
    { cells: ['Некоторые слова на -o получают -es', 'tomato → tomatoes; но photo → photos'] },
    { cells: ['Неправильные формы — запоминаем', 'child → children · man → men · woman → women · person → people · foot → feet · tooth → teeth · mouse → mice'] },
    { cells: ['Форма не меняется', 'sheep → sheep · deer → deer · fish → fish (обычно)'] },
  ],
  note: 'Множественное число зависит от значения слова и иногда от его происхождения. Например, fish обычно не меняется, fishes употребляют при разговоре о разных видах рыб.',
};

const measures: GrammarTable = {
  title: 'Как посчитать неисчисляемое',
  columns: [{ title: 'Единица количества' }, { title: 'Пример' }],
  rows: [
    { cells: ['Стакан / бутылка', cell('a glass of water / two bottles of water', 'стакан воды / две бутылки воды')] },
    { cells: ['Кусок / единица', cell('a piece of advice / two pieces of information', 'один совет / две единицы информации')] },
    { cells: ['Ломтик / порция', cell('a slice of bread / two portions of rice', 'ломтик хлеба / две порции риса')] },
    { cells: ['Вес / объём', cell('a kilo of sugar / two litres of milk', 'килограмм сахара / два литра молока')] },
    { cells: ['Предмет / единица', cell('an item of furniture / two pieces of equipment', 'предмет мебели / две единицы оборудования')] },
  ],
};

export const nounSections: GrammarSection[] = [
  {
    title: '1. Что можно посчитать, а что нельзя',
    blocks: [
      { kind: 'text', text: 'Существительное называет человека, предмет, вещество или понятие. Исчисляемые существительные можно посчитать: a flower (один цветок), two flowers (два цветка). В единственном числе перед таким словом обычно нужен артикль a/an, the или другое определяющее слово: my flower.' },
      { kind: 'text', text: 'Неисчисляемые существительные обозначают вещество, массу, совокупность или понятие. В этом значении у них обычно нет множественного числа и перед ними не ставят a/an: water, information, furniture. Даже если по-русски можно сказать «советы» или «сведения», английские advice и information обычно неисчисляемые.' },
      { kind: 'table', table: countability },
      { kind: 'rule', text: 'There is + один предмет или неисчисляемое: There is a flower / There is water. There are + несколько предметов: There are flowers.' },
      { kind: 'text', text: 'Some — некоторое количество, any — обычно в вопросах и отрицаниях, no — отсутствие: some flowers / some water; Are there any flowers? / Is there any water?; no flowers / no water. Few/little без a означают «мало», a few/a little — «немного, но есть».' },
    ],
  },
  {
    title: '2. Основные виды неисчисляемых существительных',
    blocks: [
      { kind: 'list', items: [
        'Жидкости и напитки (water, milk, juice, oil)',
        'Газы (air, oxygen, steam)',
        'Сыпучие продукты и пищевые массы (rice, sugar, flour, bread, meat)',
        'Материалы и вещества (wood, metal, gold, glass, sand)',
        'Природные явления, погода и осадки (weather, rain, snow, sunshine)',
        'Абстрактные понятия, качества и состояния (love, happiness, patience, freedom)',
        'Знания, сведения, советы и новости (knowledge, information, advice, news)',
        'Собирательные названия предметов и ресурсов (furniture, equipment, luggage, clothing, software, traffic)',
        'Деятельность, работа и процессы (work, homework, research, progress, travel)',
        'Обобщённые величины и ресурсы (time, money, energy, space)',
        'Учебные дисциплины и области знания (mathematics, physics, economics)',
        'Виды искусства и спорта (music, art, tennis, football)',
        'Некоторые болезни и состояния здоровья (measles, diabetes, flu)',
        'Языки (English, Russian)',
      ] },
      { kind: 'text', text: 'Это основные смысловые группы, а не закрытый список слов. Исчисляемость зависит от значения: chicken — курятина / a chicken — курица; paper — бумага / a paper — статья; coffee — кофе / two coffees — две порции кофе. Слова clothes и scissors, напротив, употребляются во множественном числе: это не обычные неисчисляемые формы с is.' },
    ],
  },
  {
    title: '3. Множественное число и единицы количества',
    blocks: [
      { kind: 'table', table: plural },
      { kind: 'table', table: measures },
      { kind: 'examples', items: [
        { en: 'There are many glasses of water.', ru: 'Есть много стаканов воды. Считаем стаканы, а не воду.' },
        { en: 'The news is good.', ru: 'Новости хорошие. News обычно требует is, несмотря на окончание -s.' },
        { en: 'We found two bugs and need more information.', ru: 'Мы нашли два бага и нам нужно больше информации.' },
      ] },
      { kind: 'checks', items: [
        { question: 'Выбери: many / much information.', answer: 'much information — information неисчисляемое.' },
        { question: 'Вставь is или are: There ___ some water in the cup.', answer: 'is — water неисчисляемое.' },
        { question: 'Вставь is или are: There ___ three bottles of water.', answer: 'are — считаем три бутылки.' },
        { question: 'Как по-английски «два совета»?', answer: 'two pieces of advice, не two advices.' },
        { question: 'Образуй множественное число: city, box, child.', answer: 'cities, boxes, children.' },
      ] },
    ],
  },
];
