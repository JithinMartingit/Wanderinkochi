export class KochiSoundscape {
  private ctx: AudioContext | null = null;
  private waveGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private lfo: OscillatorNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private windNoise: AudioWorkletNode | ScriptProcessorNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private isRunning = false;

  public start() {
    if (this.isRunning) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.isRunning = true;

      // 1. Noise Generator for Sea Ocean waves / ripples
      const bufferSize = 2 * this.ctx.sampleRate;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      // 2. High cut Filter to shape noise into soft waves
      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.Q.value = 1.0;

      // 3. Dynamic Gain swept by LFO to simulate ebbs and flows of tides
      this.waveGain = this.ctx.createGain();
      this.waveGain.gain.setValueAtTime(0.01, this.ctx.currentTime);

      this.lfo = this.ctx.createOscillator();
      this.lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // 12-second wave cycles

      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(400, this.ctx.currentTime); // control frequency cutoff sweep

      // Route LFO to sweep water cutoff
      this.lfo.connect(lfoGain);
      lfoGain.connect(this.filter.frequency);

      // Connect Noise -> lowpass -> Volume -> Output
      noiseSource.connect(this.filter);
      this.filter.connect(this.waveGain);
      this.waveGain.connect(this.ctx.destination);

      // Start noise and LFO
      noiseSource.start();
      this.lfo.start();

      // 4. Harmonic Backwater Drone (deep, cozy warm drone)
      this.droneGain = this.ctx.createGain();
      this.droneGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.droneGain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 3);

      const rootFrequencies = [55, 110, 165]; // beautiful A-minor rich drone
      rootFrequencies.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq + Math.random() * 0.2, this.ctx.currentTime);

        const oscGain = this.ctx.createGain();
        // subtle individual offsets
        oscGain.gain.setValueAtTime(0.02 / (idx + 1), this.ctx.currentTime);

        osc.connect(oscGain);
        oscGain.connect(this.droneGain!);
        osc.start();
        this.droneOscs.push(osc);
      });

      this.droneGain.connect(this.ctx.destination);

      // Fade in the wave volume gently to avoid clicking sounds
      this.waveGain.gain.linearRampToValueAtTime(0.3, this.ctx.currentTime + 4);

    } catch (e) {
      console.warn('Web Audio API not supported or blocked:', e);
    }
  }

  public stop() {
    if (!this.isRunning) return;
    this.isRunning = false;

    if (this.ctx) {
      const t = this.ctx.currentTime;
      
      // Gentle fade out to avoid clicks
      if (this.waveGain) {
        this.waveGain.gain.cancelScheduledValues(t);
        this.waveGain.gain.linearRampToValueAtTime(0, t + 1.5);
      }
      if (this.droneGain) {
        this.droneGain.gain.cancelScheduledValues(t);
        this.droneGain.gain.linearRampToValueAtTime(0, t + 1.5);
      }

      setTimeout(() => {
        try {
          if (!this.isRunning && this.ctx) {
            this.lfo?.stop();
            this.droneOscs.forEach(osc => osc.stop());
            this.ctx.close();
            this.ctx = null;
          }
        } catch (e) {
          console.error(e);
        }
      }, 1600);
    }
  }
}
