'use client';

import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Download, Volume2, Sliders } from 'lucide-react';
import { soundscapes, AudioManager, downloadAudio } from '@/lib/audioUtils';
import AIIntegration from '@/components/AIIntegration';

export default function SoundscapePage() {
  const [selectedSoundscape, setSelectedSoundscape] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [frequencyMask, setFrequencyMask] = useState(4000);
  const [isLoading, setIsLoading] = useState(false);
  const audioManagerRef = useRef<AudioManager | null>(null);

  useEffect(() => {
    audioManagerRef.current = new AudioManager();
    
    return () => {
      if (audioManagerRef.current) {
        audioManagerRef.current.destroy();
      }
    };
  }, []);

  const handleSoundscapeSelect = async (soundscapeId: string) => {
    if (!audioManagerRef.current) return;
    
    setIsLoading(true);
    setIsPlaying(false);
    
    try {
      await audioManagerRef.current.loadAudio(soundscapeId);
      setSelectedSoundscape(soundscapeId);
      audioManagerRef.current.setVolume(volume);
      audioManagerRef.current.setFrequencyMask(frequencyMask);
    } catch (error) {
      console.error('Error loading audio:', error);
    } finally {
      setIsLoading(false);
    }
  };



  const togglePlayback = async () => {
    if (!audioManagerRef.current || !selectedSoundscape) return;

    if (isPlaying) {
      audioManagerRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioManagerRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Error playing audio:', error);
      }
    }
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolume(newVolume);
    if (audioManagerRef.current) {
      audioManagerRef.current.setVolume(newVolume);
    }
  };

  const handleFrequencyChange = (newFrequency: number) => {
    setFrequencyMask(newFrequency);
    if (audioManagerRef.current) {
      audioManagerRef.current.setFrequencyMask(newFrequency);
    }
  };

  const handleDownload = () => {
    if (selectedSoundscape) {
      const soundscape = soundscapes.find(s => s.id === selectedSoundscape);
      if (soundscape) {
        // For now, show a message about download functionality
        alert(`Download feature for ${soundscape.name} will be available in the full version. The synthetic audio is generated in real-time and optimized for your specific MRI session.`);
      }
    }
  };

  const selectedSoundscapeData = soundscapes.find(s => s.id === selectedSoundscape);

  const handleAIAnalysis = (result: any) => {
    if (result.success && result.analysis) {
      // Auto-apply AI recommendations
      const recommendations = result.analysis.recommendations;
      if (recommendations.optimalSoundscape) {
        handleSoundscapeSelect(recommendations.optimalSoundscape);
      }
      if (recommendations.frequencyMasking) {
        setFrequencyMask(recommendations.frequencyMasking);
      }
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Soundscape</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select a calming soundscape to mask MRI noise and enhance your comfort during the scan
          </p>
        </div>

        {/* Soundscape Selection Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {soundscapes.map((soundscape) => (
            <div
              key={soundscape.id}
              onClick={() => handleSoundscapeSelect(soundscape.id)}
              className={`soundscape-card ${selectedSoundscape === soundscape.id ? 'active' : ''} ${
                isLoading && selectedSoundscape === soundscape.id ? 'opacity-50' : ''
              }`}
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${soundscape.color} rounded-full flex items-center justify-center text-2xl mb-4 mx-auto`}>
                {soundscape.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                {soundscape.name}
              </h3>
              <p className="text-gray-600 text-center text-sm">
                {soundscape.description}
              </p>
              {selectedSoundscape === soundscape.id && (
                <div className="mt-4 text-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse mx-auto"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* AI Integration Section */}
        <div className="mb-12">
          <AIIntegration onAnalysisComplete={handleAIAnalysis} />
        </div>

        {/* Audio Controls */}
        {selectedSoundscape && (
          <div className="medical-card p-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Playback Controls */}
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                  <Play className="w-6 h-6 mr-2 text-blue-600" />
                  Playback Controls
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-gray-700">Currently Playing:</span>
                    <div className="flex items-center space-x-2">
                      <span className={`w-3 h-3 bg-gradient-to-r ${selectedSoundscapeData?.color} rounded-full`}></span>
                      <span className="font-medium text-gray-900">{selectedSoundscapeData?.name}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <button
                      onClick={togglePlayback}
                      disabled={isLoading}
                      className="medical-button flex items-center space-x-2 disabled:opacity-50"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-5 h-5" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5" />
                          <span>Play</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={handleDownload}
                      className="medical-button-secondary flex items-center space-x-2"
                    >
                      <Download className="w-5 h-5" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Audio Settings */}
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                  <Sliders className="w-6 h-6 mr-2 text-green-600" />
                  Audio Settings
                </h3>

                <div className="space-y-6">
                  {/* Volume Control */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="flex items-center space-x-2 text-gray-700 font-medium">
                        <Volume2 className="w-4 h-4" />
                        <span>Volume</span>
                      </label>
                      <span className="text-sm font-medium text-gray-600">
                        {Math.round(volume * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                      className="slider"
                    />
                  </div>

                  {/* Frequency Masking */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="flex items-center space-x-2 text-gray-700 font-medium">
                        <Sliders className="w-4 h-4" />
                        <span>Frequency Masking</span>
                      </label>
                      <span className="text-sm font-medium text-gray-600">
                        {frequencyMask} Hz
                      </span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="8000"
                      step="100"
                      value={frequencyMask}
                      onChange={(e) => handleFrequencyChange(parseInt(e.target.value))}
                      className="slider"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      Adjust to match MRI noise frequency (typically 100-4000 Hz)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Usage Instructions */}
            <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-200">
              <h4 className="font-semibold text-blue-900 mb-2">💡 Usage Tips</h4>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• Start playback before your MRI scan begins</li>
                <li>• Adjust volume to a comfortable level that masks the MRI noise</li>
                <li>• Use frequency masking to target specific MRI machine noise ranges</li>
                <li>• Download your preferred soundscape for offline use during the scan</li>
              </ul>
            </div>
          </div>
        )}

        {!selectedSoundscape && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Volume2 className="w-12 h-12 text-gray-400" />
            </div>
            <p className="text-xl text-gray-500">Select a soundscape above to begin</p>
          </div>
        )}
      </div>
    </div>
  );
}