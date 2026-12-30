import type { GrammarSection } from './types';

export const articleSections: GrammarSection[] = [{
  title: 'Как выбрать артикль',
  blocks: [
    { kind: 'text', text: 'Артикль стоит перед существительным или перед его прилагательным: a new laptop. В русском языке такого отдельного слова нет; смысл часто передают слова «один», «какой-то», «этот» или сам контекст.' },
    { kind: 'table', table: {
      title: 'Три варианта',
      columns: [{ title: 'Артикль' }, { title: 'Когда нужен и пример' }],
      rows: [
        { cells: ['a / an', 'Один исчисляемый предмет, не конкретный: a book, an apple. A перед согласным звуком, an перед гласным.'] },
        { cells: ['the', 'Конкретный или уже известный предмет: the book on the table. Также the sun — в данном контексте единственный предмет.'] },
        { cells: ['Без артикля', 'Предметы вообще во множественном числе: Books are useful. Вещество или понятие вообще: Water is important. Перед my, this, some артикль не нужен.'] },
      ],
      note: 'Выбирай a/an по звуку: an hour, a university. The можно использовать с исчисляемыми и неисчисляемыми словами, если речь о конкретном предмете или количестве.',
    } },
  ],
}];

export const existenceSections: GrammarSection[] = [{
  title: 'Наличие и принадлежность',
  blocks: [
    { kind: 'text', text: 'There is / are ставим, когда сообщаем, что что-то существует или находится где-то. Have / has ставим, когда говорим, что у кого-то что-то есть.' },
    { kind: 'table', table: {
      title: 'Утверждение, отрицание, вопрос',
      columns: [{ title: 'Конструкция' }, { title: 'Пример' }],
      rows: [
        { cells: ['There is / isn’t / Is there…?', 'There is a bug. / There isn’t a bug. / Is there a bug?'] },
        { cells: ['There are / aren’t / Are there…?', 'There are two bugs. / There aren’t any bugs. / Are there any bugs?'] },
        { cells: ['Have / don’t have / Do…have?', 'I have a laptop. / I don’t have a laptop. / Do you have a laptop?'] },
        { cells: ['Has / doesn’t have / Does…have?', 'She has access. / She doesn’t have access. / Does she have access?'] },
      ],
      note: 'There is также сочетается с неисчисляемыми словами: There is some water. После does/doesn’t используем have, а не has.',
    } },
  ],
}];

export const auxiliarySections: GrammarSection[] = [{
  title: 'Слова-помощники в предложении',
  blocks: [
    { kind: 'text', text: 'В английском часто недостаточно изменить интонацию, чтобы задать вопрос. Нужно поставить слово-помощник перед тем, кто выполняет действие. Для отрицания добавляем к помощнику not.' },
    { kind: 'table', table: {
      title: 'Как выбрать помощника',
      columns: [{ title: 'Помощник' }, { title: 'Вопрос / отрицание' }],
      rows: [
        { cells: ['Do / does — Present Simple', 'Do you work? / She doesn’t work.'] },
        { cells: ['Did — Past Simple', 'Did you work? / I didn’t work.'] },
        { cells: ['Am / is / are; was / were — be', 'Are you ready? / He isn’t ready. / Was she ready?'] },
        { cells: ['Have / has / had — Perfect', 'Have you finished? / She hasn’t finished.'] },
        { cells: ['Will — будущее', 'Will you work? / I won’t work.'] },
        { cells: ['Can / must / should — модальные', 'Can you help? / I can’t help.'] },
      ],
      note: 'После do, does, did, will и модальных глаголов основной глагол берём в начальной форме: Did she work? После have/has/had в Perfect — третья форма (done, tested).',
    } },
  ],
}];
