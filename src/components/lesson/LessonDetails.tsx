import type { Lesson } from '../../data/lessons';
import { useSpeech } from '../../hooks/useSpeech';
import { SpeechButton } from '../ui/SpeechButton';
import { getTable, ProgramTableView } from './ProgramTable';
import { GrammarSections } from './GrammarSections';

export function LessonDetails({ lesson }: { lesson: Lesson }) {
  const { speak, stop, isPlaying, playingText } = useSpeech();
  const formatted = lesson.programContent ? getTable({ title: lesson.title, content: lesson.programContent }) : null;

  const toggleSpeech = (text: string) => {
    if (isPlaying && playingText === text) stop();
    else speak(text);
  };

  return (
    <div className="lesson-explanation">
      <section>
        <h4>Правило простыми словами</h4>
        <p>{lesson.explanation}</p>
        <div className="rule-formula">{lesson.formula}</div>
      </section>
      {lesson.grammarSections && <GrammarSections sections={lesson.grammarSections} />}
      {lesson.examples.length > 0 && (
        <section>
          <h4>Примеры с переводом</h4>
          <div className="lesson-examples">
            {lesson.examples.map(({ en, ru }) => (
              <div key={en}>
                <span>{en}</span>
                <small>{ru}</small>
              </div>
            ))}
          </div>
        </section>
      )}
      <section>
        <h4>На что обратить внимание</h4>
        <p>{lesson.tip}</p>
      </section>
      <section>
        <h4>Попробуй самостоятельно</h4>
        <p>{lesson.practice}</p>
        {lesson.check && (
          <div className="lesson-check">
            <p>{lesson.check.question}</p>
            <details><summary>Проверить ответ</summary><p>{lesson.check.answer}</p></details>
          </div>
        )}
      </section>
      {!!lesson.audioItems?.length && (
        <div className="lesson-audio-grid">
          <small>Послушай произношение</small>
          <div>
            {lesson.audioItems.map((item, index) => (
              <SpeechButton key={`${item.label}-${index}`} label={item.label} phonetic={item.phonetic}
                isPlaying={playingText === item.text && isPlaying} onToggle={() => toggleSpeech(item.text)} />
            ))}
          </div>
        </div>
      )}
      {lesson.programContent && (
        <details className="lesson-reference">
          <summary>Подробный конспект и таблицы</summary>
          {formatted && <ProgramTableView table={formatted.table} />}
          <pre className="lesson-program-content">{lesson.programContent}</pre>
        </details>
      )}
    </div>
  );
}
