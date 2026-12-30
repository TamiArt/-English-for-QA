import referenceImage from '../../assets/lessons/prepositions-reference.webp?url';
import { cell, type GrammarSection, type GrammarTable, type GrammarValue } from './types';

const table = (title: string, headings: string[], rows: GrammarValue[][], note?: string): GrammarTable => ({
  title, columns: headings.map((heading) => ({ title: heading })), rows: rows.map((cells) => ({ cells })), note,
});

const timePlace: GrammarTable = {
  title: 'IN → ON → AT: от общего к конкретному',
  columns: [
    { title: 'Предлог' },
    { title: 'Время', subtitle: 'Когда?' },
    { title: 'Место', subtitle: 'Где?' },
  ],
  rows: [
    { tone: 'green', cells: [cell('in', 'период / внутри'), 'in 2024 — в 2024 году\nin January — в январе\nin winter — зимой\nin the 21st century — в XXI веке', 'in Russia — в России\nin Moscow — в Москве\nin the city — в городе\nin the room — в комнате'] },
    { tone: 'gold', cells: [cell('on', 'день / поверхность'), 'on Monday — в понедельник\non May 1st — 1 мая\non my birthday — в день рождения', 'on the table — на столе\non the wall — на стене\non Main Street — на улице Мейн (амер. вариант)\non the third floor — на третьем этаже'] },
    { tone: 'coral', cells: [cell('at', 'точка / момент'), 'at 5 o’clock — в 5 часов\nat noon — в полдень\nat the moment — в данный момент', 'at the door — у двери\nat the bus stop — на остановке\nat 123 Main Street — по конкретному адресу\nat home — дома'] },
  ],
  note: 'Это модель для запоминания, а не абсолютное правило. In the morning, at night, on the phone и другие устойчивые сочетания нужно учить отдельно.',
};

const location = table('Предлоги места: где находится предмет?', ['Предлог / значение', 'Пример с переводом'], [
  [cell('in', 'внутри'), cell('in the room', 'в комнате')],
  [cell('on', 'на поверхности'), cell('on the table', 'на столе')],
  [cell('at', 'у / возле / в точке'), cell('at the window', 'у окна')],
  [cell('under', 'под'), cell('under the bed', 'под кроватью')],
  [cell('above', 'выше, над'), cell('above the clouds', 'над облаками')],
  [cell('below', 'ниже'), cell('below zero', 'ниже нуля')],
  [cell('between', 'между отдельными объектами'), cell('between two buildings', 'между двумя зданиями')],
  [cell('among', 'среди группы'), cell('among friends', 'среди друзей')],
  [cell('next to', 'рядом с'), cell('next to the bank', 'рядом с банком')],
  [cell('behind', 'за'), cell('behind the house', 'за домом')],
  [cell('in front of', 'перед'), cell('in front of the school', 'перед школой')],
], 'Under часто означает непосредственно под предметом, below — ниже уровня. Between употребляется между различимыми объектами, among — внутри группы.');

const movement = table('Предлоги движения: куда, откуда и каким путём?', ['Предлог / значение', 'Пример с переводом'], [
  [cell('to', 'к / в, цель движения'), cell('go to school', 'идти в школу')],
  [cell('into', 'внутрь'), cell('walk into the room', 'войти в комнату')],
  [cell('out of', 'изнутри наружу'), cell('get out of the car', 'выйти из машины')],
  [cell('through', 'сквозь / через'), cell('walk through the park', 'пройти через парк')],
  [cell('across', 'поперёк / с одной стороны на другую'), cell('walk across the street', 'перейти улицу')],
  [cell('along', 'вдоль'), cell('walk along the river', 'идти вдоль реки')],
  [cell('towards', 'по направлению к'), cell('walk towards the station', 'идти в сторону станции')],
  [cell('from', 'от / из'), cell('come from Russia', 'быть родом из России / приехать из России')],
], 'In the room — уже в комнате. Into the room — движение внутрь комнаты. To показывает цель, towards — направление, но не обязательно достижение цели.');

const fixedExpressions = table('Устойчивые выражения и нулевой предлог', ['Группа', 'Запомни целиком'], [
  [cell('IN'), 'in the morning / afternoon / evening — утром / днём / вечером\nin time — вовремя (до того, как станет поздно)\nin the end — в конце концов'],
  [cell('ON'), 'on time — точно в срок\non holiday / on vacation — в отпуске\non the phone — по телефону\non business — по делам'],
  [cell('AT'), 'at night — ночью\nat the weekend — на выходных (брит.)\nat work — на работе\nat university — в университете\nat home — дома'],
  [cell('Без предлога'), 'go home — идти домой\nlast week — на прошлой неделе\nnext year — в следующем году\nevery day — каждый день'],
], 'В американском английском обычно on the weekend. С конкретным утром/вечером — on Monday morning. Не путай on time (по расписанию) и in time (достаточно рано, чтобы успеть).');

const moreTime = table('Другие важные предлоги времени', ['Предлог / когда нужен', 'Пример'], [
  [cell('before / after', 'до / после'), cell('before the meeting / after lunch', 'до встречи / после обеда')],
  [cell('during', 'во время события'), cell('during the test', 'во время теста')],
  [cell('for', 'как долго'), cell('for two hours', 'в течение двух часов')],
  [cell('since', 'с какого момента'), cell('since Monday', 'с понедельника')],
  [cell('until', 'до момента окончания'), cell('work until 5', 'работать до пяти')],
  [cell('by', 'не позднее срока'), cell('finish by Friday', 'закончить не позднее пятницы')],
], 'For two hours — длительность. Since Monday — начало периода. By Friday — крайний срок; until Friday — действие продолжается до пятницы.');

const work = table('Готовые сочетания для работы и QA', ['Сочетание', 'Пример'], [
  [cell('work on', 'работать над'), cell('I work on a project.', 'Я работаю над проектом.')],
  [cell('work at / for', 'работать в организации / на работодателя'), cell('I work at a company.', 'Я работаю в компании.')],
  [cell('work from home', 'работать из дома'), cell('I work from home on Mondays.', 'По понедельникам я работаю из дома.')],
  [cell('interested in', 'интересоваться'), cell('I am interested in testing.', 'Я интересуюсь тестированием.')],
  [cell('responsible for', 'отвечать за'), cell('I am responsible for QA.', 'Я отвечаю за QA.')],
  [cell('depend on', 'зависеть от'), cell('It depends on the requirements.', 'Это зависит от требований.')],
  [cell('look for', 'искать'), cell('I am looking for a bug.', 'Я ищу дефект.')],
  [cell('listen to / wait for', 'слушать / ждать'), cell('Wait for the response.', 'Дождись ответа.')],
]);

export const prepositionSections: GrammarSection[] = [
  {
    title: '1. Предлоги времени и места',
    blocks: [
      { kind: 'text', text: 'Предлог — маленькое слово, которое связывает слова и уточняет, где, когда или куда происходит действие. In, on и at могут переводиться одинаково («в», «на», «у»), поэтому выбирай их по смыслу, а не по русскому переводу.' },
      { kind: 'table', table: timePlace },
      { kind: 'image', src: referenceImage, alt: 'Схема предлогов IN, ON, AT от общего к частному: время, место, предлоги движения, исключения и устойчивые выражения.', caption: 'Исходная памятка: предлоги времени, места и движения. Нажми, чтобы открыть изображение в полном размере.' },
      { kind: 'table', table: fixedExpressions },
      { kind: 'table', table: moreTime },
      { kind: 'checks', items: [
        { question: 'Вставь предлоги: ___ Monday, ___ 9 a.m., ___ January.', answer: 'on Monday, at 9 a.m., in January — день, точное время, месяц.' },
        { question: 'Как сказать «Я работаю дома по понедельникам» (из дома)?', answer: 'I work from home on Mondays.' },
        { question: 'Релиз должен быть готов не позднее пятницы: Finish the release ___ Friday.', answer: 'by Friday — крайний срок, а не продолжительность.' },
      ] },
    ],
  },
  {
    title: '2. Место и движение',
    blocks: [
      { kind: 'text', text: 'Если отвечаем на «где?», описываем положение. Если отвечаем на «куда?», «откуда?» или «по какому пути?», выбираем предлог движения.' },
      { kind: 'table', table: location },
      { kind: 'table', table: movement },
      { kind: 'checks', items: [
        { question: 'Войди в комнату: Walk ___ the room.', answer: 'into — движение внутрь.' },
        { question: 'Тикет находится между двумя задачами в списке: The ticket is ___ two tasks.', answer: 'between — между отдельными объектами.' },
      ] },
    ],
  },
  {
    title: '3. Сочетания с предлогами',
    blocks: [
      { kind: 'text', text: 'Не всегда можно догадаться, какой предлог следует за глаголом или прилагательным. Запоминай такие выражения целиком.' },
      { kind: 'table', table: work },
      { kind: 'checks', items: [
        { question: 'I am responsible ___ testing.', answer: 'for — responsible for означает «отвечать за».' },
        { question: 'We are waiting ___ the API response.', answer: 'for — wait for означает «ждать».' },
      ] },
    ],
  },
];
