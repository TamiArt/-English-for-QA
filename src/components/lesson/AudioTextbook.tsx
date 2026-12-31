import { Headphones, Pause, Play, SkipBack, SkipForward, Square, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { programLessons } from '../../data/programLessons';
import { buildNarration, type ReadingMode } from '../../lib/audio/narration';
import { AudioReader, type ReaderState } from '../../lib/audio/reader';
import { createBrowserReaderDriver } from '../../lib/audio/browserDriver';
import { rankRussianVoices, speechAvailable } from '../../lib/speechVoice';
import { useKeepScreenAwake } from '../../hooks/useKeepScreenAwake';

const allModules = [...new Set(programLessons.map(({ module }) => module))];

export function AudioTextbook({ onClose, startLessonId }: { onClose: () => void; startLessonId?: number }) {
  const [module, setModule] = useState('all');
  const [mode, setMode] = useState<ReadingMode>('rules');
  const [rate, setRate] = useState(1);
  const [voiceURI, setVoiceURI] = useState('');
  const voiceURIRef = useRef(voiceURI);
  voiceURIRef.current = voiceURI;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [keepAwake, setKeepAwake] = useState(false);
  const [state, setState] = useState<ReaderState>({ index: 0, status: 'idle' });
  const requestedId = useRef(startLessonId);
  const previousStart = useRef(startLessonId);
  const [reader] = useState(() => new AudioReader(createBrowserReaderDriver(() => voiceURIRef.current), setState));
  const lessons = useMemo(() => module === 'all' ? programLessons : programLessons.filter((lesson) => lesson.module === module), [module]);
  const queue = useMemo(() => buildNarration(lessons, mode), [lessons, mode]);
  const chunk = queue[state.index] ?? queue[0];
  const lesson = lessons.find(({ id }) => id === chunk?.lessonId);
  const lessonIndex = lessons.findIndex(({ id }) => id === lesson?.id);
  const playing = state.status === 'playing';
  const supported = speechAvailable();
  const russianVoices = useMemo(() => rankRussianVoices(voices), [voices]);
  const wakeMessage = useKeepScreenAwake(keepAwake && playing);

  useEffect(() => {
    if (!supported) return;
    const refreshVoices = () => setVoices(window.speechSynthesis.getVoices());
    refreshVoices();
    window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', refreshVoices);
  }, [supported]);

  useEffect(() => {
    if (previousStart.current !== startLessonId) {
      requestedId.current = startLessonId;
      previousStart.current = startLessonId;
    }
    const index = requestedId.current ? queue.findIndex(({ lessonId }) => lessonId === requestedId.current) : 0;
    reader.load(queue, Math.max(index, 0));
    return () => reader.dispose();
  }, [queue, reader, startLessonId]);

  const selectLesson = (id: number) => {
    requestedId.current = id;
    const index = queue.findIndex(({ lessonId }) => lessonId === id);
    if (index >= 0) reader.seek(index);
  };
  const statuses = {
    idle: 'Готово к прослушиванию',
    playing: 'Читаем урок',
    paused: 'На паузе',
    finished: 'Выбранная программа прослушана',
    error: 'Чтение остановлено',
  };
  const lessonChunks = queue.filter(({ lessonId }) => lessonId === chunk?.lessonId).length;
  const first = queue.findIndex(({ lessonId }) => lessonId === chunk?.lessonId);
  const position = state.index - first + 1;

  return (
    <section id="audio-textbook" className="audio-textbook" aria-label="Аудиоучебник">
      <header className="audio-header">
        <div className="audio-heading"><Headphones size={24} aria-hidden="true" /><div><h2>Аудиоучебник</h2><p>Слушай уроки подряд, не переключая их вручную.</p></div></div>
        <button className="audio-icon" type="button" aria-label="Закрыть аудиоучебник и остановить чтение" onClick={onClose}><X size={20} /></button>
      </header>
      <div className="audio-settings">
        <label>Что слушать<select value={module} onChange={(event) => { requestedId.current = lesson?.id; setModule(event.target.value); }}>
          <option value="all">Вся программа</option>
          {allModules.map((item) => <option key={item}>{item}</option>)}
        </select></label>
        <label>Урок<select value={lesson?.id ?? ''} onChange={(event) => selectLesson(Number(event.target.value))}>
          {lessons.map(({ id, title }) => <option key={id} value={id}>{id}. {title}</option>)}
        </select></label>
        <label>Режим<select value={mode} onChange={(event) => { requestedId.current = lesson?.id; setMode(event.target.value as ReadingMode); }}>
          <option value="rules">Главные правила и примеры</option>
          <option value="theory">Полная теория и таблицы</option>
        </select></label>
        <label>Скорость<select value={rate} onChange={(event) => { const next = Number(event.target.value); setRate(next); reader.setRate(next); }}>
          <option value={0.75}>0,75×</option><option value={1}>1×</option><option value={1.2}>1,2×</option><option value={1.4}>1,4×</option>
        </select></label>
        <label>Русский голос<select value={voiceURI} onChange={(event) => setVoiceURI(event.target.value)}>
          <option value="">Автовыбор — лучший доступный</option>
          {russianVoices.map((voice, index) => <option key={voice.voiceURI} value={voice.voiceURI}>{index + 1}. {voice.name} ({voice.lang})</option>)}
        </select></label>
      </div>
      {russianVoices.length === 0
        ? <p className="audio-note" role="status">Русские голоса не обнаружены. Установи русский голос в настройках устройства или браузера; список обновится автоматически.</p>
        : <p className="audio-note">Доступно русских голосов: {russianVoices.length} из 5. Выбор применяется только к русским фрагментам; английские примеры сохраняют английское произношение.</p>}
      <div className="audio-now">
        <small>{statuses[state.status]} · урок {lessonIndex + 1} из {lessons.length}</small>
        <strong>{lesson?.title}</strong>
        <p>{chunk?.section} · фрагмент {Math.max(1, position)} из {lessonChunks}</p>
        <progress aria-label="Прогресс текущего урока" max={Math.max(1, lessonChunks)} value={state.status === 'finished' ? lessonChunks : Math.max(0, position - 1)} />
      </div>
      <div className="audio-controls">
        <button type="button" className="audio-icon" disabled={lessonIndex <= 0} aria-label="Предыдущий урок" onClick={() => reader.moveLesson(-1)}><SkipBack size={22} /></button>
        <button type="button" className="audio-play" disabled={!supported} onClick={() => playing ? reader.pause() : reader.play()}>
          {playing ? <Pause size={24} /> : <Play size={24} />} {playing ? 'Пауза' : state.status === 'paused' || state.status === 'error' ? 'Продолжить' : 'Слушать'}
        </button>
        <button type="button" className="audio-icon" disabled={lessonIndex >= lessons.length - 1} aria-label="Следующий урок" onClick={() => reader.moveLesson(1)}><SkipForward size={22} /></button>
        <button type="button" className="audio-icon" aria-label="Остановить и вернуться к началу" onClick={() => reader.stop()}><Square size={20} /></button>
      </div>
      {!supported && <p className="audio-message" role="alert">Синтез речи недоступен. Открой приложение в браузере, который поддерживает чтение текста.</p>}
      {state.message && <p className="audio-message" role="status">{state.message}</p>}
      <label className="audio-awake"><input type="checkbox" checked={keepAwake} onChange={(event) => setKeepAwake(event.target.checked)} /> Не гасить экран при чтении, если возможно</label>
      {wakeMessage && <p className="audio-note" role="status">{wakeMessage}</p>}
      <p className="audio-note">Русские правила и английские примеры читаются голосами устройства. Подключи звук автомобиля до поездки. При блокировке экрана или смене приложения браузер может остановить озвучку; фоновое воспроизведение зависит от устройства.</p>
    </section>
  );
}
