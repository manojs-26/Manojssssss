export interface Soundscape {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  audioUrl: string;
}

export const soundscapes: Soundscape[] = [
  {
    id: 'ocean',
    name: 'Ocean Waves',
    description: 'Gentle ocean waves for deep relaxation',
    icon: '🌊',
    color: 'from-blue-400 to-cyan-500',
    audioUrl: '/audio/ocean-waves.mp3'
  },
  {
    id: 'forest',
    name: 'Forest Ambience',
    description: 'Peaceful forest sounds with birds and wind',
    icon: '🌲',
    color: 'from-green-400 to-emerald-500',
    audioUrl: '/audio/forest-ambience.mp3'
  },
  {
    id: 'rain',
    name: 'Gentle Rain',
    description: 'Soft rainfall for ultimate tranquility',
    icon: '🌧️',
    color: 'from-gray-400 to-blue-400',
    audioUrl: '/audio/gentle-rain.mp3'
  },
  {
    id: 'instrumental',
    name: 'Soft Instrumental',
    description: 'Calming piano and ambient music',
    icon: '🎵',
    color: 'from-purple-400 to-pink-500',
    audioUrl: '/audio/soft-instrumental.mp3'
  },
  {
    id: 'whitenoise',
    name: 'White Noise',
    description: 'Pure white noise for focus and masking',
    icon: '📻',
    color: 'from-gray-500 to-gray-600',
    audioUrl: '/audio/white-noise.mp3'
  }
];

import { SyntheticAudioGenerator } from './syntheticAudio';

export class AudioManager {
  private syntheticGenerator: SyntheticAudioGenerator | null = null;
  private currentAudioController: { play: () => void; stop: () => void; setVolume: (volume: number) => void } | null = null;
  private isCurrentlyPlaying = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.syntheticGenerator = new SyntheticAudioGenerator();
    }
  }

  async loadAudio(soundscapeId: string): Promise<void> {
    if (!this.syntheticGenerator) return;

    // Stop current audio if playing
    if (this.currentAudioController) {
      this.currentAudioController.stop();
    }

    // Generate synthetic audio based on soundscape type
    switch (soundscapeId) {
      case 'ocean':
        this.currentAudioController = this.syntheticGenerator.generateOceanWaves();
        break;
      case 'forest':
        this.currentAudioController = this.syntheticGenerator.generateForestAmbience();
        break;
      case 'rain':
        this.currentAudioController = this.syntheticGenerator.generateRain();
        break;
      case 'instrumental':
        this.currentAudioController = this.syntheticGenerator.generateSoftInstrumental();
        break;
      case 'whitenoise':
        this.currentAudioController = this.syntheticGenerator.generateWhiteNoise();
        break;
      default:
        this.currentAudioController = this.syntheticGenerator.generateOceanWaves();
    }
  }

  async play(): Promise<void> {
    if (this.currentAudioController && this.syntheticGenerator) {
      await this.syntheticGenerator.resumeContext();
      this.currentAudioController.play();
      this.isCurrentlyPlaying = true;
    }
  }

  pause(): void {
    if (this.currentAudioController) {
      this.currentAudioController.stop();
      this.isCurrentlyPlaying = false;
    }
  }

  setVolume(volume: number): void {
    if (this.currentAudioController) {
      this.currentAudioController.setVolume(volume);
    }
  }

  setFrequencyMask(frequency: number): void {
    // This is handled by the individual generators
    // In a real implementation, this would apply filtering
  }

  isPlaying(): boolean {
    return this.isCurrentlyPlaying;
  }

  getCurrentTime(): number {
    return 0; // Synthetic audio doesn't have a specific duration
  }

  getDuration(): number {
    return Infinity; // Synthetic audio loops indefinitely
  }

  destroy(): void {
    if (this.currentAudioController) {
      this.currentAudioController.stop();
    }
    if (this.syntheticGenerator) {
      this.syntheticGenerator.destroy();
    }
  }
}

export function downloadAudio(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}