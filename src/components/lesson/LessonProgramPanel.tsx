import { ChevronDown, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { programLessons } from '../../data/programLessons';
import { LessonDetails } from './LessonDetails';

export const LessonProgramPanel = () => {
  const [openSection, setOpenSection] = useState<number | null>(null);

  return (
    <section className="program-panel" id="program">
      <div className="program-intro">
        <div className="program-icon"><GraduationCap size={22} /></div>
        <div>
          <h1>Программа обучения</h1>
          <p>Правила, примеры и упражнения от первых букв до английского для работы в IT.</p>
        </div>
      </div>
      <div className="program-sections">
        {programLessons.map((lesson) => {
          const isOpen = openSection === lesson.id;
          return (
            <article className={`program-section ${isOpen ? 'open' : ''}`} key={lesson.id}>
              <button className="program-section-toggle" type="button" onClick={() => setOpenSection(isOpen ? null : lesson.id)} aria-expanded={isOpen}>
                <span><small>Урок {String(lesson.id).padStart(2, '0')} · {lesson.level}</small><strong>{lesson.title}</strong></span>
                <ChevronDown size={18} />
              </button>
              {isOpen && <div className="program-body"><LessonDetails lesson={lesson} /></div>}
            </article>
          );
        })}
      </div>
    </section>
  );
};
