import type { Lesson } from '../../data/lessons';
import type { GrammarBlock, GrammarValue } from '../../data/grammar/types';

export type ReadingMode = 'rules' | 'theory';
export type SpeechLanguage = 'ru-RU' | 'en-GB';

export interface NarrationChunk {
  text: string;
  lang: SpeechLanguage;
  lessonId: number;
  section: string;
}

const clean = (text: string) => text
  .replace(/\[[^\]]*\]/g, '') // Written phonetic transcriptions are not spoken.
  .replace(/→/g, '. ').replace(/·|\t/g, '. ')
  .replace(/\s+/g, ' ').trim();

const MAX_CHARS = 180;

// Switch voices at actual changes of script, not across punctuation or numbers.
function languageRuns(text: string): { text: string; lang: SpeechLanguage }[] {
  const matches = clean(text).match(/[\p{Script=Cyrillic}]+|[\p{Script=Latin}]+|[^\p{Script=Cyrillic}\p{Script=Latin}]+/gu) ?? [];
  const result: { text: string; lang: SpeechLanguage }[] = [];
  let pending = '';
  for (const part of matches) {
    const lang = /^[\p{Script=Cyrillic}]/u.test(part) ? 'ru-RU' : /^[\p{Script=Latin}]/u.test(part) ? 'en-GB' : null;
    if (!lang) { pending += part; continue; }
    const last = result[result.length - 1];
    if (last?.lang === lang) last.text += pending + part;
    else {
      if (last) last.text += pending;
      result.push({ lang, text: last ? part : pending + part });
    }
    pending = '';
  }
  if (result.length) result[result.length - 1]!.text += pending;
  else if (pending.trim()) result.push({ lang: 'ru-RU', text: pending });
  return result;
}

function bounded(text: string): string[] {
  const words = text.trim().split(/\s+/);
  const chunks: string[] = [];
  let line = '';
  for (const word of words) {
    if (line && line.length + word.length + 1 > MAX_CHARS) { chunks.push(line); line = ''; }
    if (word.length > MAX_CHARS) {
      if (line) { chunks.push(line); line = ''; }
      for (let i = 0; i < word.length; i += MAX_CHARS) chunks.push(word.slice(i, i + MAX_CHARS));
    } else line += (line ? ' ' : '') + word;
  }
  if (line) chunks.push(line);
  return chunks;
}

const describeCell = (value: GrammarValue) => typeof value === 'string' ? value : [value.term, value.translation].filter(Boolean).join('. ');

function blockText(block: GrammarBlock): string[] {
  switch (block.kind) {
    case 'text': case 'rule': return [block.text];
    case 'list': return block.items;
    case 'table': return [
      block.table.title,
      ...block.table.rows.map(({ cells }) => cells.map((value, i) => `${block.table.columns[i].title}: ${describeCell(value)}`).join('. ')),
      ...(block.table.note ? [block.table.note] : []),
    ];
    case 'examples': return block.items.flatMap(({ en, ru }) => [en, ru]);
    case 'checks': return []; // Exercises remain in the written textbook.
    case 'image': return [block.alt]; // The accompanying theory describes the image.
  }
}

export function buildNarration(lessons: Lesson[], mode: ReadingMode): NarrationChunk[] {
  const result: NarrationChunk[] = [];
  for (const lesson of lessons) {
    const add = (section: string, text: string) => {
      for (const run of languageRuns(text)) {
        for (const part of bounded(run.text)) if (/[\p{L}\p{N}]/u.test(part)) result.push({ text: part, lang: run.lang, lessonId: lesson.id, section });
      }
    };
    add('Начало урока', `Урок ${lesson.id}. ${lesson.title}.`);
    add('Правило', lesson.explanation);
    add('Формула', lesson.formula);
    if (mode === 'theory') {
      if (lesson.programContent) {
        for (const line of lesson.programContent.split(/\r?\n/)) {
          const spokenLine = /\[[^\]]+\]/.test(line) ? line.replace(/\s*\([а-яё\s-]+\)([.!?]?)$/iu, '$1') : line;
          add('Теория', spokenLine);
        }
      }
      for (const section of lesson.grammarSections ?? []) {
        add('Теория', section.title);
        for (const block of section.blocks) for (const text of blockText(block)) add(section.title, text);
      }
    }
    for (const { en, ru } of lesson.examples) { add('Примеры', en); add('Примеры', ru); }
    add('Важно', lesson.tip);
  }
  return result;
}
