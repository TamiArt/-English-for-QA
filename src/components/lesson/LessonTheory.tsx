import type { Lesson } from '../../data/lessons';
import { GrammarSections } from './GrammarSections';
import { getTable, ProgramTableView } from './ProgramTable';

export function LessonTheory({ lesson }: { lesson: Lesson }) {
  const content = lesson.programContent;
  const formatted = content ? getTable({ title: lesson.title, content }) : null;

  if (!content && !lesson.grammarSections?.length) return null;

  return (
    <section className="lesson-theory">
      <h4>Теория</h4>
      {content && (
        formatted ? <>
          {formatted.before.trim() && <div className="lesson-program-content">{formatted.before.trim()}</div>}
          <ProgramTableView table={formatted.table} />
          {formatted.after.trim() && <div className="lesson-program-content">{formatted.after.trim()}</div>}
        </> : <div className="lesson-program-content">{content}</div>
      )}
      {lesson.grammarSections && <GrammarSections sections={lesson.grammarSections} />}
    </section>
  );
}
