export class SyntheticAudioGenerator {
  private context: AudioContext;
  private currentNodes: AudioNode[] = [];

  constructor() {
    this.context = new (window.AudioContext || (window as any).webkitAudioContext)();
  }

  private stopCurrentAudio() {
    this.currentNodes.forEach(node => {
      if ('stop' in node) {
        (node as any).stop();
      }
    });
    this.currentNodes = [];
  }

  generateOceanWaves(): { play: () => void; stop: () => void; setVolume: (volume: number) => void } {
    const gainNode = this.context.createGain();
    gainNode.connect(this.context.destination);
    
    let isPlaying = false;
    let oscillators: OscillatorNode[] = [];

    const play = () => {
      if (isPlaying) return;
      isPlaying = true;

      // Create multiple oscillators for ocean wave effect
      const frequencies = [80, 120, 200, 300];
      
      frequencies.forEach((freq, index) => {
        const oscillator = this.context.createOscillator();
        const oscGain = this.context.createGain();
        const lfo = this.context.createOscillator(); // Low Frequency Oscillator for modulation
        const lfoGain = this.context.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(freq, this.context.currentTime);

        // LFO for wave-like modulation
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.1 + index * 0.05, this.context.currentTime);
        lfoGain.gain.setValueAtTime(freq * 0.1, this.context.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);

        oscGain.gain.setValueAtTime(0.1 / frequencies.length, this.context.currentTime);
        
        oscillator.connect(oscGain);
        oscGain.connect(gainNode);

        oscillator.start();
        lfo.start();

        oscillators.push(oscillator);
        this.currentNodes.push(oscillator, lfo);
      });
    };

    const stop = () => {
      if (!isPlaying) return;
      isPlaying = false;
      oscillators.forEach(osc => osc.stop());
      oscillators = [];
    };

    const setVolume = (volume: number) => {
      gainNode.gain.setValueAtTime(volume, this.context.currentTime);
    };

    return { play, stop, setVolume };
  }

  generateForestAmbience(): { play: () => void; stop: () => void; setVolume: (volume: number) => void } {
    const gainNode = this.context.createGain();
    gainNode.connect(this.context.destination);
    
    let isPlaying = false;
    let oscillators: OscillatorNode[] = [];

    const play = () => {
      if (isPlaying) return;
      isPlaying = true;

      // Wind sound (low frequency)
      const windOsc = this.context.createOscillator();
      const windGain = this.context.createGain();
      windOsc.type = 'sawtooth';
      windOsc.frequency.setValueAtTime(60, this.context.currentTime);
      windGain.gain.setValueAtTime(0.05, this.context.currentTime);
      windOsc.connect(windGain);
      windGain.connect(gainNode);
      windOsc.start();
      oscillators.push(windOsc);

      // Bird chirps (higher frequencies with randomness)
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          if (!isPlaying) return;
          const birdOsc = this.context.createOscillator();
          const birdGain = this.context.createGain();
          birdOsc.type = 'sine';
          birdOsc.frequency.setValueAtTime(800 + Math.random() * 1200, this.context.currentTime);
          birdGain.gain.setValueAtTime(0.02, this.context.currentTime);
          birdGain.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + 0.5);
          birdOsc.connect(birdGain);
          birdGain.connect(gainNode);
          birdOsc.start();
          birdOsc.stop(this.context.currentTime + 0.5);
        }, Math.random() * 3000);
      }

      this.currentNodes.push(...oscillators);
    };

    const stop = () => {
      if (!isPlaying) return;
      isPlaying = false;
      oscillators.forEach(osc => osc.stop());
      oscillators = [];
    };

    const setVolume = (volume: number) => {
      gainNode.gain.setValueAtTime(volume, this.context.currentTime);
    };

    return { play, stop, setVolume };
  }

  generateRain(): { play: () => void; stop: () => void; setVolume: (volume: number) => void } {
    const gainNode = this.context.createGain();
    gainNode.connect(this.context.destination);
    
    let isPlaying = false;
    let noiseSource: AudioBufferSourceNode | null = null;

    const play = () => {
      if (isPlaying) return;
      isPlaying = true;

      // Generate white noise for rain effect
      const bufferSize = this.context.sampleRate * 2;
      const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
      const data = buffer.getChannelData(0);

      // Fill with random noise
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.1;
      }

      noiseSource = this.context.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      // Filter to make it sound more like rain
      const filter = this.context.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(200, this.context.currentTime);

      noiseSource.connect(filter);
      filter.connect(gainNode);
      noiseSource.start();

      this.currentNodes.push(noiseSource);
    };

    const stop = () => {
      if (!isPlaying) return;
      isPlaying = false;
      if (noiseSource) {
        noiseSource.stop();
        noiseSource = null;
      }
    };

    const setVolume = (volume: number) => {
      gainNode.gain.setValueAtTime(volume, this.context.currentTime);
    };

    return { play, stop, setVolume };
  }

  generateSoftInstrumental(): { play: () => void; stop: () => void; setVolume: (volume: number) => void } {
    const gainNode = this.context.createGain();
    gainNode.connect(this.context.destination);
    
    let isPlaying = false;
    let oscillators: OscillatorNode[] = [];

    const play = () => {
      if (isPlaying) return;
      isPlaying = true;

      // Simple chord progression (C major, A minor, F major, G major)
      const chords = [
        [261.63, 329.63, 392.00], // C major
        [220.00, 261.63, 329.63], // A minor
        [174.61, 220.00, 261.63], // F major
        [196.00, 246.94, 293.66]  // G major
      ];

      let currentChord = 0;
      
      const playChord = () => {
        if (!isPlaying) return;

        // Stop previous chord
        oscillators.forEach(osc => osc.stop());
        oscillators = [];

        // Play current chord
        chords[currentChord].forEach(freq => {
          const osc = this.context.createOscillator();
          const oscGain = this.context.createGain();
          
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, this.context.currentTime);
          oscGain.gain.setValueAtTime(0.05, this.context.currentTime);
          
          osc.connect(oscGain);
          oscGain.connect(gainNode);
          osc.start();
          
          oscillators.push(osc);
        });

        currentChord = (currentChord + 1) % chords.length;
        
        if (isPlaying) {
          setTimeout(playChord, 4000); // Change chord every 4 seconds
        }
      };

      playChord();
      this.currentNodes.push(...oscillators);
    };

    const stop = () => {
      if (!isPlaying) return;
      isPlaying = false;
      oscillators.forEach(osc => osc.stop());
      oscillators = [];
    };

    const setVolume = (volume: number) => {
      gainNode.gain.setValueAtTime(volume, this.context.currentTime);
    };

    return { play, stop, setVolume };
  }

  generateWhiteNoise(): { play: () => void; stop: () => void; setVolume: (volume: number) => void } {
    const gainNode = this.context.createGain();
    gainNode.connect(this.context.destination);
    
    let isPlaying = false;
    let noiseSource: AudioBufferSourceNode | null = null;

    const play = () => {
      if (isPlaying) return;
      isPlaying = true;

      // Generate white noise
      const bufferSize = this.context.sampleRate * 2;
      const buffer = this.context.createBuffer(1, bufferSize, this.context.sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      noiseSource = this.context.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;
      noiseSource.connect(gainNode);
      noiseSource.start();

      this.currentNodes.push(noiseSource);
    };

    const stop = () => {
      if (!isPlaying) return;
      isPlaying = false;
      if (noiseSource) {
        noiseSource.stop();
        noiseSource = null;
      }
    };

    const setVolume = (volume: number) => {
      gainNode.gain.setValueAtTime(volume * 0.3, this.context.currentTime); // Reduce white noise volume
    };

    return { play, stop, setVolume };
  }

  async resumeContext() {
    if (this.context.state === 'suspended') {
      await this.context.resume();
    }
  }

  destroy() {
    this.stopCurrentAudio();
    if (this.context) {
      this.context.close();
    }
  }
}