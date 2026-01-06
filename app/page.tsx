'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface Option {
  id: number;
  name: string;
}

export default function Home() {
  const router = useRouter();
  const [makes, setMakes] = useState<Option[]>([]);
  const [models, setModels] = useState<Option[]>([]);
  const [generations, setGenerations] = useState<Option[]>([]);
  const [engines, setEngines] = useState<Option[]>([]);

  const [selectedMake, setSelectedMake] = useState<number | null>(null);
  const [selectedModel, setSelectedModel] = useState<number | null>(null);
  const [selectedGeneration, setSelectedGeneration] = useState<number | null>(null);
  const [selectedEngine, setSelectedEngine] = useState<number | null>(null);

  const [loading, setLoading] = useState(false);
  const API_URL = process.env.NEXT_PUBLIC_API_URL || ''; // Empty string uses Next.js API routes

  // Fetch makes on mount
  useEffect(() => {
    fetch(`${API_URL}/api/makes`)
      .then(res => res.json())
      .then(data => setMakes(data))
      .catch(err => console.error('Error fetching makes:', err));
  }, [API_URL]);

  // Fetch models when make is selected
  useEffect(() => {
    if (selectedMake) {
      setLoading(true);
      fetch(`${API_URL}/api/models/${selectedMake}`)
        .then(res => res.json())
        .then(data => {
          setModels(data);
          setGenerations([]);
          setEngines([]);
          setSelectedModel(null);
          setSelectedGeneration(null);
          setSelectedEngine(null);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching models:', err);
          setLoading(false);
        });
    }
  }, [selectedMake, API_URL]);

  // Fetch generations when model is selected
  useEffect(() => {
    if (selectedModel) {
      setLoading(true);
      fetch(`${API_URL}/api/generations/${selectedModel}`)
        .then(res => res.json())
        .then(data => {
          setGenerations(data);
          setEngines([]);
          setSelectedGeneration(null);
          setSelectedEngine(null);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching generations:', err);
          setLoading(false);
        });
    }
  }, [selectedModel, API_URL]);

  // Fetch engines when generation is selected
  useEffect(() => {
    if (selectedGeneration) {
      setLoading(true);
      fetch(`${API_URL}/api/engines/${selectedGeneration}`)
        .then(res => res.json())
        .then(data => {
          setEngines(data);
          setSelectedEngine(null);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching engines:', err);
          setLoading(false);
        });
    }
  }, [selectedGeneration, API_URL]);

  const handleTune = () => {
    if (selectedEngine) {
      router.push(`/results?engineId=${selectedEngine}`);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-gas-red py-4 md:py-6 px-4 md:px-8 shadow-2xl">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-4">
            <Image
              src="/logo.png"
              alt="GAS Motorsport Logo"
              width={128}
              height={128}
              className="w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32"
              priority
            />
            <div>
              <h1 className="text-xl md:text-3xl font-black tracking-tight">GAS MOTORSPORT</h1>
              <p className="text-xs md:text-sm font-medium text-white/90">Performance Tuning Specialist</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-16">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-black mb-3 md:mb-4 text-white">
            UNLEASH YOUR CAR&apos;S POTENTIAL
          </h2>
          <p className="text-base md:text-xl text-gray-400">
            Select your vehicle and discover the power gains
          </p>
        </div>

        {/* Selection Form */}
        <div className="bg-zinc-900 rounded-xl p-4 md:p-8 shadow-2xl border border-zinc-800">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* Make Selection */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gas-red uppercase tracking-wide">
                Make
              </label>
              <select
                value={selectedMake || ''}
                onChange={(e) => setSelectedMake(Number(e.target.value))}
                className="w-full bg-black border-2 border-zinc-700 rounded-lg px-4 py-3 text-white focus:border-gas-red focus:outline-none transition-colors"
                disabled={makes.length === 0}
              >
                <option value="">Select Make</option>
                {makes.map((make) => (
                  <option key={make.id} value={make.id}>
                    {make.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Model Selection */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gas-red uppercase tracking-wide">
                Model
              </label>
              <select
                value={selectedModel || ''}
                onChange={(e) => setSelectedModel(Number(e.target.value))}
                className="w-full bg-black border-2 border-zinc-700 rounded-lg px-4 py-3 text-white focus:border-gas-red focus:outline-none transition-colors disabled:opacity-50"
                disabled={!selectedMake || models.length === 0}
              >
                <option value="">Select Model</option>
                {models.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Generation/Year Selection */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gas-red uppercase tracking-wide">
                Year / Generation
              </label>
              <select
                value={selectedGeneration || ''}
                onChange={(e) => setSelectedGeneration(Number(e.target.value))}
                className="w-full bg-black border-2 border-zinc-700 rounded-lg px-4 py-3 text-white focus:border-gas-red focus:outline-none transition-colors disabled:opacity-50"
                disabled={!selectedModel || generations.length === 0}
              >
                <option value="">Select Year</option>
                {generations.map((gen) => (
                  <option key={gen.id} value={gen.id}>
                    {gen.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Engine Selection */}
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gas-red uppercase tracking-wide">
                Engine
              </label>
              <select
                value={selectedEngine || ''}
                onChange={(e) => setSelectedEngine(Number(e.target.value))}
                className="w-full bg-black border-2 border-zinc-700 rounded-lg px-4 py-3 text-white focus:border-gas-red focus:outline-none transition-colors disabled:opacity-50"
                disabled={!selectedGeneration || engines.length === 0}
              >
                <option value="">Select Engine</option>
                {engines.map((engine) => (
                  <option key={engine.id} value={engine.id}>
                    {engine.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Loading Indicator */}
          {loading && (
            <div className="mt-6 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gas-red"></div>
              <p className="text-gray-400 mt-2">Loading...</p>
            </div>
          )}

          {/* Tune Button */}
          <button
            onClick={handleTune}
            disabled={!selectedEngine}
            className="mt-6 md:mt-8 w-full bg-gas-red hover:bg-red-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-black text-lg md:text-xl py-3 md:py-4 rounded-lg transition-all transform hover:scale-105 active:scale-95 disabled:transform-none shadow-lg uppercase tracking-wider"
          >
            {selectedEngine ? '🔥 TUNE NOW' : 'Select Your Vehicle'}
          </button>

          {/* Info Text */}
          <p className="text-center text-gray-500 text-xs md:text-sm mt-3 md:mt-4">
            * Select all options to see tuning results
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-16">
          <div className="bg-zinc-900 p-4 md:p-6 rounded-lg border border-zinc-800 text-center">
            <div className="text-3xl md:text-4xl mb-2 md:mb-3">⚡</div>
            <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">More Power</h3>
            <p className="text-gray-400 text-xs md:text-sm">Up to +50hp gain</p>
          </div>
          <div className="bg-zinc-900 p-4 md:p-6 rounded-lg border border-zinc-800 text-center">
            <div className="text-3xl md:text-4xl mb-2 md:mb-3">🔧</div>
            <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">Stage 1 Tuning</h3>
            <p className="text-gray-400 text-xs md:text-sm">Professional chiptuning</p>
          </div>
          <div className="bg-zinc-900 p-4 md:p-6 rounded-lg border border-zinc-800 text-center">
            <div className="text-3xl md:text-4xl mb-2 md:mb-3">✅</div>
            <h3 className="font-bold text-base md:text-lg mb-1 md:mb-2">Safe & Tested</h3>
            <p className="text-gray-400 text-xs md:text-sm">Proven results</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 border-t border-zinc-800 py-6 md:py-8 mt-8 md:mt-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center text-gray-500">
          <p className="text-xs md:text-sm">&copy; 2025 GAS Motorsport. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
