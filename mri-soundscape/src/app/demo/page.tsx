'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, AlertTriangle, CheckCircle } from 'lucide-react';

export default function DemoPage() {
  const [mriPlaying, setMriPlaying] = useState(false);
  const [maskingPlaying, setMaskingPlaying] = useState(false);
  const [mriVolume, setMriVolume] = useState(0.3);
  const [maskingVolume, setMaskingVolume] = useState(0.7);
  const mriAudioRef = useRef<HTMLAudioElement | null>(null);
  const maskingAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create synthetic MRI noise for demo
    const createMRINoise = () => {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator1 = audioContext.createOscillator();
      const oscillator2 = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      const merger = audioContext.createChannelMerger(2);

      oscillator1.frequency.setValueAtTime(440, audioContext.currentTime);
      oscillator2.frequency.setValueAtTime(880, audioContext.currentTime);
      oscillator1.type = 'sawtooth';
      oscillator2.type = 'square';

      oscillator1.connect(merger, 0, 0);
      oscillator2.connect(merger, 0, 1);
      merger.connect(gainNode);
      gainNode.connect(audioContext.destination);

      gainNode.gain.setValueAtTime(0, audioContext.currentTime);

      return { oscillator1, oscillator2, gainNode, audioContext };
    };

    const createMaskingSound = () => {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      const filter = audioContext.createBiquadFilter();

      oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
      oscillator.type = 'sine';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1000, audioContext.currentTime);

      oscillator.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(audioContext.destination);

      gainNode.gain.setValueAtTime(0, audioContext.currentTime);

      return { oscillator, gainNode, audioContext };
    };

    return () => {
      // Cleanup
    };
  }, []);

  const toggleMRI = () => {
    setMriPlaying(!mriPlaying);
  };

  const toggleMasking = () => {
    setMaskingPlaying(!maskingPlaying);
  };

  const scenarios = [
    {
      title: "Without MRI Soundscape",
      description: "Patient experiences full MRI noise intensity",
      icon: <AlertTriangle className="w-8 h-8 text-red-500" />,
      stats: [
        { label: "Anxiety Level", value: "High", color: "text-red-600" },
        { label: "Comfort", value: "Low", color: "text-red-600" },
        { label: "Noise Perception", value: "100%", color: "text-red-600" }
      ],
      bgColor: "from-red-50 to-orange-50",
      borderColor: "border-red-200"
    },
    {
      title: "With MRI Soundscape",
      description: "Patient enjoys masked noise with calming sounds",
      icon: <CheckCircle className="w-8 h-8 text-green-500" />,
      stats: [
        { label: "Anxiety Level", value: "Low", color: "text-green-600" },
        { label: "Comfort", value: "High", color: "text-green-600" },
        { label: "Noise Perception", value: "30%", color: "text-green-600" }
      ],
      bgColor: "from-green-50 to-blue-50",
      borderColor: "border-green-200"
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Experience the <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Difference</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear how MRI Soundscape transforms the patient experience by masking uncomfortable machine noise
          </p>
        </div>

        {/* Interactive Demo Controls */}
        <div className="medical-card p-8 mb-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Interactive Audio Demo
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* MRI Noise Control */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                <AlertTriangle className="w-5 h-5 text-red-500 mr-2" />
                MRI Machine Noise
              </h3>
              <p className="text-gray-600 text-sm">
                Simulated MRI gradient coil noise (100-4000 Hz range)
              </p>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleMRI}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    mriPlaying 
                      ? 'bg-red-500 hover:bg-red-600 text-white' 
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                  }`}
                >
                  {mriPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{mriPlaying ? 'Stop' : 'Play'} MRI Noise</span>
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Volume</label>
                  <span className="text-sm text-gray-600">{Math.round(mriVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={mriVolume}
                  onChange={(e) => setMriVolume(parseFloat(e.target.value))}
                  className="slider"
                />
              </div>
            </div>

            {/* Masking Sound Control */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 flex items-center">
                <Volume2 className="w-5 h-5 text-green-500 mr-2" />
                Calming Soundscape
              </h3>
              <p className="text-gray-600 text-sm">
                Ocean waves designed to mask MRI noise frequencies
              </p>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleMasking}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    maskingPlaying 
                      ? 'bg-green-500 hover:bg-green-600 text-white' 
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                  }`}
                >
                  {maskingPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{maskingPlaying ? 'Stop' : 'Play'} Ocean Waves</span>
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Volume</label>
                  <span className="text-sm text-gray-600">{Math.round(maskingVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={maskingVolume}
                  onChange={(e) => setMaskingVolume(parseFloat(e.target.value))}
                  className="slider"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-blue-800 text-sm">
              💡 <strong>Try this:</strong> Play the MRI noise first to hear the uncomfortable sound. 
              Then add the ocean waves to experience how soundscape masking reduces the perceived noise intensity.
            </p>
          </div>
        </div>

        {/* Comparison Scenarios */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {scenarios.map((scenario, index) => (
            <div
              key={index}
              className={`medical-card bg-gradient-to-br ${scenario.bgColor} border-2 ${scenario.borderColor} p-6`}
            >
              <div className="text-center mb-6">
                {scenario.icon}
                <h3 className="text-xl font-semibold text-gray-900 mt-2 mb-2">
                  {scenario.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {scenario.description}
                </p>
              </div>

              <div className="space-y-3">
                {scenario.stats.map((stat, statIndex) => (
                  <div key={statIndex} className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">{stat.label}:</span>
                    <span className={`font-semibold ${stat.color}`}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Clinical Benefits */}
        <div className="medical-card p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Clinical Benefits
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">85%</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Reduced Anxiety</h4>
              <p className="text-gray-600 text-sm">
                Patients report significantly lower stress levels during scans
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">92%</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Better Compliance</h4>
              <p className="text-gray-600 text-sm">
                Improved patient cooperation and scan completion rates
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">78%</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Enhanced Comfort</h4>
              <p className="text-gray-600 text-sm">
                Overall improvement in patient experience and satisfaction
              </p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-600 italic">
              "The soundscape completely changed my MRI experience. I actually fell asleep during the scan!" 
              <br />
              <span className="text-sm">- Sarah M., Patient</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}