import { useId } from 'react';
import type { GrammarBlock, GrammarSection, GrammarTable, GrammarValue } from '../../data/grammar/types';

function TableCell({ value }: { value: GrammarValue }) {
  if (typeof value === 'string') return <span className="grammar-cell-text">{value}</span>;
  return (
    <span className="grammar-cell-content">
      <span className="grammar-cell-term" lang="en">{value.term}</span>
      {value.ipa && <span className="grammar-cell-ipa">/{value.ipa}/</span>}
      {value.translation && <span className="grammar-cell-translation">{value.translation}</span>}
    </span>
  );
}

export function GrammarReferenceTable({ table }: { table: GrammarTable }) {
  const id = useId();
  const layout = table.compact ? 'compact' : table.columns.length > 3 ? 'wide' : table.columns.length === 3 ? 'medium' : 'fluid';
  const needsScroll = layout === 'wide' || layout === 'medium';
  return (
    <div className="grammar-table-block">
      <h6 id={id} className="grammar-table-title">{table.title}</h6>
      {needsScroll && <p className="grammar-scroll-hint">На узком экране прокручивай таблицу вправо.</p>}
      <div className="grammar-table-scroll" role="region" aria-labelledby={id} tabIndex={0}>
        <table className={`grammar-table grammar-table--${layout}`} aria-labelledby={id}>
          <thead>
            <tr>
              {table.columns.map(({ title, subtitle, tone }) => (
                <th key={title} scope="col" className={tone ? `grammar-tone-${tone}` : undefined}>
                  {title}
                  {subtitle && <span className="grammar-column-subtitle">{subtitle}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map(({ cells, tone }, rowIndex) => (
              <tr key={rowIndex} className={tone ? `grammar-row-${tone}` : undefined}>
                {cells.map((value, index) => index === 0
                  ? <th key={index} scope="row"><TableCell value={value} /></th>
                  : <td key={index}><TableCell value={value} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="grammar-note">{table.note}</p>}
    </div>
  );
}

function Block({ block }: { block: GrammarBlock }) {
  switch (block.kind) {
    case 'text':
      return <p className="grammar-text">{block.text}</p>;
    case 'list':
      return <ul className="grammar-list">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
    case 'rule':
      return <div className="rule-formula">{block.text}</div>;
    case 'table':
      return <GrammarReferenceTable table={block.table} />;
    case 'image':
      return (
        <figure className="grammar-image">
          <a href={block.src} target="_blank" rel="noopener noreferrer" aria-label="Открыть учебную памятку в полном размере">
            <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
          </a>
          <figcaption>{block.caption}</figcaption>
        </figure>
      );
    case 'examples':
      return <div className="lesson-examples">{block.items.map(({ en, ru }) => (
        <div key={en}><span lang="en">{en}</span><small>{ru}</small></div>
      ))}</div>;
    case 'checks':
      return (
        <div className="grammar-checks">
          <h5>Проверь себя</h5>
          {block.items.map(({ question, answer }) => (
            <div className="lesson-check" key={question}>
              <p>{question}</p>
              <details><summary>Проверить ответ</summary><p>{answer}</p></details>
            </div>
          ))}
        </div>
      );
  }
}

export function GrammarSections({ sections }: { sections: GrammarSection[] }) {
  return (
    <div className="grammar-sections">
      {sections.map(({ title, blocks }) => (
        <section className="grammar-section" key={title}>
          <h5 className="grammar-section-title">{title}</h5>
          {blocks.filter((block) => block.kind !== 'checks').map((block, index) => <Block key={index} block={block} />)}
        </section>
      ))}
    </div>
  );
}

export function GrammarPractice({ sections }: { sections: GrammarSection[] }) {
  const items = sections.flatMap(({ blocks }) => blocks.flatMap((block) => block.kind === 'checks' ? block.items : []));
  return items.length > 0 ? <Block block={{ kind: 'checks', items }} /> : null;
}
