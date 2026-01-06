'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

interface CarDetails {
  make: string;
  model: string;
  generation: string;
  engine: string;
  name: string;
  bhp_standard: string;
  bhp_tuned: string;
  bhp_difference: string;
  torque_standard: string;
  torque_tuned: string;
  torque_difference: string;
  type_of_fuel: string;
  method: string;
  tuningtype: string;
  cylinder_content: string;
  engine_ecu: string;
  additional_options: string;
}

function ResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const engineId = searchParams.get('engineId');
  const [carDetails, setCarDetails] = useState<CarDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [animationProgress, setAnimationProgress] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || ''; // Empty string uses Next.js API routes

  useEffect(() => {
    if (!engineId) {
      router.push('/');
      return;
    }

    fetch(`${API_URL}/api/car-details/${engineId}`)
      .then(res => res.json())
      .then(data => {
        console.log('Car details received:', data);
        setCarDetails(data);
        setLoading(false);
        // Start animation after loading
        setTimeout(() => startAnimation(), 500);
      })
      .catch(err => {
        console.error('Error fetching car details:', err);
        setLoading(false);
      });
  }, [engineId, API_URL, router]);

  const startAnimation = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 1;
      setAnimationProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => setShowResults(true), 300);
      }
    }, 30); // 3 second animation
  };

  const extractNumber = (value: string): number => {
    const match = value?.match(/(\d+)/);
    return match ? parseInt(match[1]) : 0;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 md:h-16 md:w-16 border-b-4 border-gas-red"></div>
          <p className="text-white mt-4 text-base md:text-xl">Loading tuning data...</p>
        </div>
      </div>
    );
  }

  if (!carDetails) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl">No data found</p>
          <Link href="/" className="text-gas-red mt-4 inline-block">
            Go back
          </Link>
        </div>
      </div>
    );
  }

  // Check if car has tuning data
  const hasData = carDetails.bhp_standard && carDetails.bhp_tuned;
  if (!hasData && showResults) {
    return (
      <div className="min-h-screen bg-black text-white">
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
                <p className="text-xs md:text-sm font-medium text-white/90">Performance Tuning Results</p>
              </div>
            </div>
            <Link
              href="/"
              className="bg-black text-white px-3 md:px-6 py-1.5 md:py-2 rounded-lg text-sm md:text-base font-bold hover:bg-zinc-800 transition-colors"
            >
              ← Back
            </Link>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-16 text-center">
          <h2 className="text-2xl md:text-4xl font-black mb-3 md:mb-4">
            {carDetails.make} {carDetails.model}
          </h2>
          <p className="text-base md:text-xl text-gray-400 mb-6 md:mb-8">{carDetails.generation} - {carDetails.engine}</p>
          <div className="bg-zinc-900 rounded-xl p-6 md:p-12 border border-zinc-800 mb-6 md:mb-8">
            <div className="text-4xl md:text-6xl mb-3 md:mb-4">⚠️</div>
            <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">No Tuning Data Available</h3>
            <p className="text-sm md:text-base text-gray-400 mb-4 md:mb-6">
              Unfortunately, we don&apos;t have tuning specifications for this particular vehicle configuration yet.
            </p>
            <p className="text-xs md:text-sm text-gray-500 mb-6 md:mb-8">
              Try selecting a different make, model, or engine variant.
            </p>
            <Link
              href="/"
              className="inline-block bg-gas-red hover:bg-red-700 text-white font-black text-base md:text-xl px-8 md:px-12 py-3 md:py-4 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg uppercase tracking-wider"
            >
              ← Select Another Car
            </Link>
          </div>
          <div className="bg-zinc-900 rounded-xl p-4 md:p-8 border border-zinc-800">
            <h4 className="text-base md:text-lg font-bold mb-3 md:mb-4 text-gas-red">TRY THESE POPULAR OPTIONS:</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 text-sm">
              <div className="bg-black rounded p-4">
                <p className="font-bold">Alfa Romeo 147</p>
                <p className="text-gray-400">1.6 T-Spark 105hp</p>
              </div>
              <div className="bg-black rounded p-4">
                <p className="font-bold">Audi A2</p>
                <p className="text-gray-400">1.4 TDI 90hp</p>
              </div>
              <div className="bg-black rounded p-4">
                <p className="font-bold">BMW 3 Series</p>
                <p className="text-gray-400">Various engines</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const standardHP = extractNumber(carDetails.bhp_standard);
  const tunedHP = extractNumber(carDetails.bhp_tuned);
  const hpGain = extractNumber(carDetails.bhp_difference);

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
                <p className="text-xs md:text-sm font-medium text-white/90">Performance Tuning Results</p>
              </div>
            </div>
            <Link
              href="/"
              className="bg-black text-white px-3 md:px-6 py-1.5 md:py-2 rounded-lg text-sm md:text-base font-bold hover:bg-zinc-800 transition-colors"
            >
              ← Back
            </Link>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 md:py-16">
          {/* Car Info */}
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-5xl font-black mb-1 md:mb-2 text-white">
              {carDetails.make} {carDetails.model}
            </h2>
            <p className="text-lg md:text-2xl text-gray-400 mb-1">{carDetails.generation}</p>
            <p className="text-base md:text-xl text-gas-red font-bold">{carDetails.engine}</p>
          </div>

          {/* Speedometer Animation */}
          <div className="bg-zinc-900 rounded-2xl p-6 md:p-12 shadow-2xl border border-zinc-800 mb-6 md:mb-8">
            <div className="text-center mb-6 md:mb-8">
              <h3 className="text-xl md:text-2xl font-black text-gas-red mb-1 md:mb-2">TUNING IN PROGRESS</h3>
              <p className="text-sm md:text-base text-gray-400">Stage 1 Performance Optimization</p>
            </div>

            {/* Circular Progress Bar (Speedometer Style) */}
            <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-6 md:mb-8">
              <svg className="transform -rotate-90 w-48 h-48 md:w-64 md:h-64">
                {/* Background Circle */}
                <circle
                  cx="96"
                  cy="96"
                  r="84"
                  stroke="#27272a"
                  strokeWidth="12"
                  fill="none"
                  className="md:hidden"
                />
                <circle
                  cx="128"
                  cy="128"
                  r="112"
                  stroke="#27272a"
                  strokeWidth="16"
                  fill="none"
                  className="hidden md:block"
                />
                {/* Progress Circle */}
                <circle
                  cx="96"
                  cy="96"
                  r="84"
                  stroke="#dc2626"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={528}
                  strokeDashoffset={528 - (528 * animationProgress) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-300 md:hidden"
                />
                <circle
                  cx="128"
                  cy="128"
                  r="112"
                  stroke="#dc2626"
                  strokeWidth="16"
                  fill="none"
                  strokeDasharray={704}
                  strokeDashoffset={704 - (704 * animationProgress) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-300 hidden md:block"
                />
              </svg>
              {/* Center Text */}
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <div className="text-4xl md:text-6xl font-black text-gas-red">
                  {animationProgress}%
                </div>
                <div className="text-xs md:text-sm text-gray-400 mt-1 md:mt-2">Optimizing</div>
              </div>
          </div>

            {/* HP Progress Bar */}
            <div className="max-w-md mx-auto">
              <div className="flex justify-between text-xs md:text-sm mb-2">
                <span className="text-gray-400">Standard: {carDetails.bhp_standard}</span>
                <span className="text-gas-red font-bold">Tuned: {carDetails.bhp_tuned}</span>
              </div>
              <div className="w-full bg-zinc-800 rounded-full h-3 md:h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-gas-red to-red-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${(animationProgress * tunedHP) / standardHP / 100 * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Results Grid */}
          {showResults && (
            <div className="animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                {/* BHP Card */}
                <div className="bg-gradient-to-br from-gas-red to-red-700 rounded-xl p-6 md:p-8 shadow-2xl">
                  <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4 uppercase tracking-wide">Brake Horsepower</h3>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs md:text-sm text-white/80 mb-1">Standard</p>
                      <p className="text-2xl md:text-4xl font-black">{carDetails.bhp_standard}</p>
                    </div>
                    <div className="text-3xl md:text-5xl font-black text-white/50 pb-1 md:pb-2">→</div>
                    <div>
                      <p className="text-xs md:text-sm text-white/80 mb-1">Tuned</p>
                      <p className="text-2xl md:text-4xl font-black">{carDetails.bhp_tuned}</p>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-white/20">
                    <p className="text-xs md:text-sm text-white/80">Gain</p>
                    <p className="text-3xl md:text-5xl font-black text-white">
                      +{carDetails.bhp_difference}
                    </p>
                  </div>
                </div>

                {/* Torque Card */}
                <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-xl p-6 md:p-8 shadow-2xl border border-zinc-700">
                  <h3 className="text-base md:text-lg font-bold mb-3 md:mb-4 uppercase tracking-wide text-gas-red">Torque</h3>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs md:text-sm text-gray-400 mb-1">Standard</p>
                      <p className="text-2xl md:text-4xl font-black">{carDetails.torque_standard}</p>
                    </div>
                    <div className="text-3xl md:text-5xl font-black text-gray-600 pb-1 md:pb-2">→</div>
                    <div>
                      <p className="text-xs md:text-sm text-gray-400 mb-1">Tuned</p>
                      <p className="text-2xl md:text-4xl font-black">{carDetails.torque_tuned}</p>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-zinc-700">
                    <p className="text-xs md:text-sm text-gray-400">Gain</p>
                    <p className="text-3xl md:text-5xl font-black text-gas-red">
                      +{carDetails.torque_difference}
                    </p>
                  </div>
                </div>
              </div>

              {/* Technical Details */}
              <div className="bg-zinc-900 rounded-xl p-4 md:p-8 shadow-2xl border border-zinc-800">
                <h3 className="text-xl md:text-2xl font-black mb-4 md:mb-6 text-gas-red">TECHNICAL SPECIFICATIONS</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-3 md:space-y-4">
                    <div className="flex justify-between border-b border-zinc-800 pb-2 text-sm md:text-base">
                      <span className="text-gray-400">Fuel Type:</span>
                      <span className="font-bold">{carDetails.type_of_fuel}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-800 pb-2 text-sm md:text-base">
                      <span className="text-gray-400">Method:</span>
                      <span className="font-bold">{carDetails.method}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-800 pb-2 text-sm md:text-base">
                      <span className="text-gray-400">Tuning Type:</span>
                      <span className="font-bold text-gas-red">{carDetails.tuningtype}</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-800 pb-2 text-sm md:text-base">
                      <span className="text-gray-400">Displacement:</span>
                      <span className="font-bold">{carDetails.cylinder_content}</span>
                    </div>
                  </div>
                  <div className="space-y-3 md:space-y-4">
                    <div className="flex justify-between border-b border-zinc-800 pb-2 text-sm md:text-base">
                      <span className="text-gray-400">Engine ECU:</span>
                      <span className="font-bold">{carDetails.engine_ecu}</span>
                    </div>
                    {carDetails.additional_options && (
                      <div className="border-b border-zinc-800 pb-2">
                        <span className="text-gray-400 block mb-2 text-sm md:text-base">Additional Options:</span>
                        <div className="flex flex-wrap gap-1.5 md:gap-2">
                          {carDetails.additional_options.split(';').filter(opt => opt.trim()).map((option, idx) => (
                            <span
                              key={idx}
                              className="bg-gas-red px-2 md:px-3 py-0.5 md:py-1 rounded-full text-xs font-bold"
                            >
                              {option.trim()}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-6 md:mt-8 text-center">
                <Link
                  href="/"
                  className="inline-block bg-gas-red hover:bg-red-700 text-white font-black text-base md:text-xl px-8 md:px-12 py-3 md:py-4 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg uppercase tracking-wider"
                >
                  🔥 Tune Another Car
                </Link>
              </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default function Results() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-gas-red"></div>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  );
}

