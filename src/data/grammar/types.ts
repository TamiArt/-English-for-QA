// Data-only blocks shared by the roadmap and the lesson program.
export interface GrammarCell {
  term: string;
  translation?: string;
  ipa?: string;
}

export type GrammarValue = string | GrammarCell;
export type GrammarTone = 'blue' | 'green' | 'gold' | 'violet' | 'coral';

export interface GrammarTable {
  title: string;
  columns: { title: string; subtitle?: string; tone?: GrammarTone }[];
  rows: { cells: GrammarValue[]; tone?: GrammarTone }[];
  note?: string;
  compact?: boolean;
}

export type GrammarBlock =
  | { kind: 'text'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'rule'; text: string }
  | { kind: 'table'; table: GrammarTable }
  | { kind: 'image'; src: string; alt: string; caption: string }
  | { kind: 'examples'; items: { en: string; ru: string }[] }
  | { kind: 'checks'; items: { question: string; answer: string }[] };

export interface GrammarSection {
  title: string;
  blocks: GrammarBlock[];
}

export const cell = (term: string, translation?: string, ipa?: string): GrammarCell => ({ term, translation, ipa });
