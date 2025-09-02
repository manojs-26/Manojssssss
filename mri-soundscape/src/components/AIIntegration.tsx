'use client';

import { useState } from 'react';
import { Upload, Brain, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface AIAnalysisResult {
  success: boolean;
  analysis?: {
    dominantFrequencies: number[];
    noiseIntensity: string;
    recommendations: {
      optimalSoundscape: string;
      volumeRange: string;
      frequencyMasking: number;
      maskingEffectiveness: string;
    };
  };
  error?: string;
}

interface Props {
  onAnalysisComplete: (result: AIAnalysisResult) => void;
}

export default function AIIntegration({ onAnalysisComplete }: Props) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [mriModel, setMriModel] = useState('');
  const [analysisResult, setAnalysisResult] = useState<AIAnalysisResult | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setAnalysisResult(null);
    }
  };

  const analyzeAudio = async () => {
    if (!uploadedFile) return;

    setIsAnalyzing(true);
    
    try {
      const formData = new FormData();
      formData.append('audioFile', uploadedFile);
      formData.append('mriModel', mriModel);

      const response = await fetch('/api/analyze-mri-noise', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      setAnalysisResult(result);
      onAnalysisComplete(result);
    } catch (error) {
      const errorResult = {
        success: false,
        error: 'Failed to analyze audio file'
      };
      setAnalysisResult(errorResult);
      onAnalysisComplete(errorResult);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateAdaptiveSoundscape = async (soundscapeType: string) => {
    setIsAnalyzing(true);
    
    try {
      const response = await fetch('/api/generate-soundscape', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          soundscapeType,
          mriFrequencyProfile: analysisResult?.analysis?.dominantFrequencies || [440, 880, 1320, 2200],
          customSettings: {
            mriModel,
            userPreferences: {
              volume: 0.7,
              frequencyMask: 3000
            }
          }
        }),
      });

      const result = await response.json();
      
      if (result.success) {
        alert(`AI Analysis Complete!\n\nRecommended Settings:\n• Volume: ${Math.round(result.generatedAudio.recommendedSettings.volume * 100)}%\n• Frequency Mask: ${result.generatedAudio.recommendedSettings.frequencyMask}Hz\n• Effectiveness: ${result.aiAnalysis.noiseReductionPotential} noise reduction`);
      }
    } catch (error) {
      alert('Failed to generate adaptive soundscape. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="medical-card p-6">
      <div className="flex items-center mb-4">
        <Brain className="w-6 h-6 text-purple-600 mr-2" />
        <h3 className="text-xl font-semibold text-gray-900">AI-Powered Optimization</h3>
      </div>
      
      <p className="text-gray-600 mb-6 text-sm">
        Upload a sample of your MRI machine's noise for personalized soundscape optimization
      </p>

      <div className="space-y-4">
        {/* MRI Model Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            MRI Scanner Model (Optional)
          </label>
          <input
            type="text"
            value={mriModel}
            onChange={(e) => setMriModel(e.target.value)}
            placeholder="e.g., Siemens Magnetom, GE Signa, Philips Ingenia"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* File Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload MRI Noise Sample
          </label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
            <input
              type="file"
              accept="audio/*"
              onChange={handleFileUpload}
              className="hidden"
              id="audio-upload"
            />
            <label htmlFor="audio-upload" className="cursor-pointer">
              <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600">
                {uploadedFile ? uploadedFile.name : 'Click to upload audio file'}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Supports MP3, WAV, M4A (Max 10MB)
              </p>
            </label>
          </div>
        </div>

        {/* Analyze Button */}
        {uploadedFile && (
          <button
            onClick={analyzeAudio}
            disabled={isAnalyzing}
            className="medical-button w-full flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Analyzing Audio...</span>
              </>
            ) : (
              <>
                <Brain className="w-5 h-5" />
                <span>Analyze with AI</span>
              </>
            )}
          </button>
        )}

        {/* Analysis Results */}
        {analysisResult && (
          <div className={`p-4 rounded-lg border ${
            analysisResult.success 
              ? 'bg-green-50 border-green-200' 
              : 'bg-red-50 border-red-200'
          }`}>
            <div className="flex items-center mb-2">
              {analysisResult.success ? (
                <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
              )}
              <h4 className="font-medium text-gray-900">
                {analysisResult.success ? 'Analysis Complete' : 'Analysis Failed'}
              </h4>
            </div>
            
            {analysisResult.success && analysisResult.analysis ? (
              <div className="space-y-2 text-sm">
                <p><strong>Noise Intensity:</strong> {analysisResult.analysis.noiseIntensity}</p>
                <p><strong>Recommended Soundscape:</strong> {analysisResult.analysis.recommendations.optimalSoundscape}</p>
                <p><strong>Optimal Volume:</strong> {analysisResult.analysis.recommendations.volumeRange}</p>
                <p><strong>Masking Effectiveness:</strong> {analysisResult.analysis.recommendations.maskingEffectiveness}</p>
                
                <div className="mt-4">
                  <button
                    onClick={() => generateAdaptiveSoundscape(analysisResult.analysis!.recommendations.optimalSoundscape)}
                    disabled={isAnalyzing}
                    className="medical-button-secondary text-sm px-4 py-2"
                  >
                    Generate Adaptive Soundscape
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-red-600">{analysisResult.error}</p>
            )}
          </div>
        )}

        {/* Quick AI Generation */}
        <div className="border-t pt-4">
          <p className="text-sm text-gray-600 mb-3">
            Or generate AI-optimized soundscape without uploading:
          </p>
          <div className="grid grid-cols-2 gap-2">
            {['ocean', 'forest', 'rain', 'instrumental'].map((type) => (
              <button
                key={type}
                onClick={() => generateAdaptiveSoundscape(type)}
                disabled={isAnalyzing}
                className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50 capitalize"
              >
                AI {type}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}