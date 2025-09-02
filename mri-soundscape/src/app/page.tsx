'use client';

import Link from 'next/link';
import { ArrowRight, Volume2, Heart, Shield, Waves } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center shadow-lg">
              <Heart className="w-10 h-10 text-white pulse-calm" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              MRI Soundscape
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Transform your MRI experience with adaptive soundscapes that reduce noise discomfort and promote relaxation
          </p>
          <Link
            href="/soundscape"
            className="medical-button inline-flex items-center space-x-2 text-lg"
          >
            <span>Start Your Session</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Problem Statement */}
        <div className="medical-card p-8 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                The MRI Noise Challenge
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                MRI machines generate loud, uncomfortable noise ranging from 100 Hz to 4 kHz due to gradient coils. 
                This noise can cause significant anxiety and stress for patients, affecting their comfort and the quality of the scan.
              </p>
              <div className="flex items-center space-x-2 text-red-600 mb-4">
                <Volume2 className="w-5 h-5" />
                <span className="font-medium">Up to 110 decibels - as loud as a chainsaw!</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">70%</div>
                <p className="text-gray-700">of patients report anxiety due to MRI noise</p>
              </div>
            </div>
          </div>
        </div>

        {/* Solution Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="medical-card p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Waves className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Adaptive Masking</h3>
            <p className="text-gray-600">
              AI-powered soundscapes that adapt to MRI frequency ranges, effectively masking uncomfortable noise
            </p>
          </div>

          <div className="medical-card p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Calming Experience</h3>
            <p className="text-gray-600">
              Choose from nature sounds, ocean waves, and soft music designed to reduce anxiety and promote relaxation
            </p>
          </div>

          <div className="medical-card p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Personalized Control</h3>
            <p className="text-gray-600">
              Adjust volume and frequency masking to your personal comfort level with intuitive controls
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="medical-card p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Transform Your MRI Experience?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join thousands of patients who have found comfort and peace during their MRI scans with our adaptive soundscape technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/soundscape"
              className="medical-button inline-flex items-center justify-center space-x-2"
            >
              <span>Start Session</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/demo"
              className="medical-button-secondary inline-flex items-center justify-center space-x-2"
            >
              <span>Try Demo</span>
              <Volume2 className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}