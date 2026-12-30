// Synthesized warm atlas sound effects using Web Audio API (no external audio files needed)
(function () {
  class SoundFX {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.lastPop = 0;
    }

    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    toggleMute() {
      this.muted = !this.muted;
      return this.muted;
    }

    _tone(freq, dur, type = "sine", vol = 0.08, delay = 0, slideTo = null) {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    connect(step = 0) {
      this.unlock();
      const scale = [392, 440, 493.88, 523.25, 587.33, 659.25];
      const f = scale[step % scale.length];
      this._tone(f, 0.14, "triangle", 0.09, 0, f * 1.03);
      this._tone(f * 2, 0.1, "sine", 0.025, 0.01);
    }

    disconnect() {
      this.unlock();
      this._tone(320, 0.12, "triangle", 0.06, 0, 210);
    }

    pickup() {
      const now = performance.now();
      if (now - this.lastPop < 70) return;
      this.lastPop = now;
      this._tone(520 + Math.random() * 80, 0.06, "sine", 0.032, 0, 660);
    }

    deliver(bonus = false) {
      const now = performance.now();
      if (now - this.lastPop < 55) return;
      this.lastPop = now;
      const base = bonus ? 698.46 : 587.33;
      this._tone(base, 0.11, "triangle", 0.055, 0);
      if (bonus) {
        this._tone(base * 1.25, 0.14, "sine", 0.045, 0.05);
      }
    }

    unlockStation() {
      this.unlock();
      this._tone(523.25, 0.18, "triangle", 0.075, 0);
      this._tone(659.25, 0.22, "triangle", 0.075, 0.1);
      this._tone(783.99, 0.34, "sine", 0.07, 0.2);
    }

    upgrade() {
      this.unlock();
      this._tone(440, 0.14, "triangle", 0.07, 0);
      this._tone(554.37, 0.14, "triangle", 0.07, 0.07);
      this._tone(659.25, 0.26, "triangle", 0.08, 0.14);
      this._tone(880, 0.34, "sine", 0.055, 0.21);
    }

    warn() {
      this._tone(246.94, 0.14, "sawtooth", 0.03, 0, 220);
    }

    loseLife() {
      this.unlock();
      this._tone(280, 0.22, "sawtooth", 0.06, 0, 150);
      this._tone(185, 0.32, "triangle", 0.07, 0.15, 110);
    }

    gameOver() {
      this.unlock();
      this._tone(392, 0.28, "triangle", 0.07, 0);
      this._tone(349.23, 0.28, "triangle", 0.07, 0.22);
      this._tone(311.13, 0.34, "triangle", 0.07, 0.44);
      this._tone(261.63, 0.65, "sine", 0.08, 0.66);
    }

    click() {
      this.unlock();
      this._tone(620, 0.05, "sine", 0.04, 0, 500);
    }

    eventBell() {
      this._tone(587.33, 0.24, "sine", 0.055, 0);
      this._tone(880, 0.45, "sine", 0.045, 0.08);
    }
  }

  window.SoundFX = SoundFX;
})();
