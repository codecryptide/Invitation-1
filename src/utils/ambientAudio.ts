import { assetUrl } from './assetUrl';
import { WEDDING_DATA } from '../data/wedding';

class WeddingAudioEngine {
  private htmlAudio: HTMLAudioElement | null = null;
  private ctx: AudioContext | null = null;
  private intervalId: number | null = null;
  private isPlaying = false;
  private useSynthFallback = false;

  async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    await this.play();
    return this.isPlaying;
  }

  async play(): Promise<void> {
    if (this.isPlaying) return;

    // Try custom MP3 first if user placed public/audio/wedding-bgm.mp3
    if (!this.useSynthFallback) {
      try {
        const res = await fetch(assetUrl(WEDDING_DATA.music.mp3Path), { method: 'HEAD' });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('audio')) {
          if (!this.htmlAudio) {
            this.htmlAudio = new Audio(assetUrl(WEDDING_DATA.music.mp3Path));
            this.htmlAudio.loop = true;
            this.htmlAudio.volume = 0.45;
          }
          await this.htmlAudio.play();
          this.isPlaying = true;
          return;
        }
      } catch {
        // Fall through to gentle ambient Web Audio chord pad
      }
      this.useSynthFallback = true;
    }

    this.startAmbientSynth();
  }

  private startAmbientSynth() {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      // Romantic warm Maj7 chord progression (Fmaj7 -> Cmaj7 -> Dm9 -> Am7)
      const chords = [
        [174.61, 220.0, 261.63, 329.63],
        [130.81, 196.0, 246.94, 329.63],
        [146.83, 220.0, 261.63, 329.63],
        [220.0, 261.63, 329.63, 392.0],
      ];
      let step = 0;

      const triggerChord = () => {
        if (!this.ctx || !this.isPlaying) return;
        const now = this.ctx.currentTime;
        const notes = chords[step % chords.length];
        step += 1;

        notes.forEach((freq, idx) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = idx === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, now + idx * 0.14);

          gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
          gain.gain.exponentialRampToValueAtTime(0.028, now + idx * 0.14 + 0.65);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 3.6);

          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + idx * 0.14);
          osc.stop(now + idx * 0.14 + 3.8);
        });
      };

      this.isPlaying = true;
      triggerChord();
      this.intervalId = window.setInterval(triggerChord, 3800);
    } catch {
      this.isPlaying = false;
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const weddingAudio = new WeddingAudioEngine();
