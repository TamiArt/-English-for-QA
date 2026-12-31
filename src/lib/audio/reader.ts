import type { NarrationChunk } from './narration';

export type ReaderStatus = 'idle' | 'playing' | 'paused' | 'finished' | 'error';
export interface ReaderState {
  index: number;
  status: ReaderStatus;
  message?: string;
}
export interface ReaderDriver {
  speak(chunk: NarrationChunk, rate: number, onEnd: () => void, onError: (message: string) => void, onInterrupt: () => void): void;
  cancel(): void;
}

// Independent of React and the Web Speech API; stale callbacks are ignored.
export class AudioReader {
  private state: ReaderState = { index: 0, status: 'idle' };
  private revision = 0;
  private rate = 1;
  private chunks: NarrationChunk[] = [];

  constructor(private driver: ReaderDriver, private notify: (state: ReaderState) => void) {}

  private update(state: ReaderState) {
    this.state = state;
    this.notify({ ...state });
  }

  load(chunks: NarrationChunk[], index = 0) {
    this.revision++;
    this.driver.cancel();
    this.chunks = chunks;
    this.update({ index: Math.min(Math.max(0, index), Math.max(chunks.length - 1, 0)), status: 'idle' });
  }

  play() {
    if (!this.chunks.length || this.state.status === 'playing') return;
    if (this.state.status === 'finished') this.state.index = 0;
    this.speakCurrent();
  }

  private speakCurrent() {
    const index = this.state.index;
    const chunk = this.chunks[index];
    if (!chunk) return;
    const revision = ++this.revision;
    this.update({ index, status: 'playing' });
    this.driver.speak(chunk, this.rate, () => {
      if (revision !== this.revision || this.state.status !== 'playing') return;
      if (index + 1 >= this.chunks.length) this.update({ index, status: 'finished' });
      else { this.state.index = index + 1; this.speakCurrent(); }
    }, (message) => {
      if (revision === this.revision) this.update({ index, status: 'error', message });
    }, () => {
      if (revision !== this.revision) return;
      this.revision++;
      this.update({ index, status: 'paused', message: 'Чтение приостановлено: включена другая озвучка.' });
    });
  }

  pause() {
    if (this.state.status !== 'playing') return;
    this.revision++;
    this.driver.cancel();
    this.update({ index: this.state.index, status: 'paused' });
  }

  stop() {
    this.revision++;
    this.driver.cancel();
    this.update({ index: 0, status: 'idle' });
  }

  seek(index: number) {
    if (!this.chunks.length) return;
    const playing = this.state.status === 'playing';
    this.revision++;
    this.driver.cancel();
    this.update({ index: Math.round(Math.min(Math.max(index, 0), this.chunks.length - 1)), status: 'paused' });
    if (playing) this.speakCurrent();
  }

  moveLesson(direction: -1 | 1) {
    const id = this.chunks[this.state.index]?.lessonId;
    if (id === undefined) return;
    const first = this.chunks.findIndex((chunk) => chunk.lessonId === id);
    const next = direction === 1
      ? this.chunks.findIndex((chunk, index) => index > first && chunk.lessonId !== id)
      : first > 0 ? this.chunks.findIndex((chunk) => chunk.lessonId === this.chunks[first - 1].lessonId) : -1;
    if (next >= 0) this.seek(next);
  }

  setRate(rate: number) {
    this.rate = Math.min(1.4, Math.max(0.7, rate));
    if (this.state.status === 'playing') this.seek(this.state.index);
  }

  dispose() {
    this.revision++;
    this.driver.cancel();
  }
}
