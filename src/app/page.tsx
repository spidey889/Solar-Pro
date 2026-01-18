"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setImageUrl(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate image");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setImageUrl(url);
    } catch (error) {
      console.error("Error generating image:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#0a0a0a] text-white overflow-hidden relative selection:bg-purple-500/30">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px]" />
      </div>

      <main className="w-full max-w-3xl flex flex-col items-center gap-12 z-10">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 pb-2">
            Solar Pro
          </h1>
          <p className="text-white/40 text-lg font-light tracking-wide">
            Transform ideas into reality
          </p>
        </div>

        {/* Input Area */}
        <div className="w-full relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl opacity-20 group-hover:opacity-40 transition duration-500 blur-sm"></div>
          <div className="relative flex flex-col sm:flex-row gap-0 bg-[#121212] rounded-xl border border-white/10 p-2 shadow-2xl backdrop-blur-xl">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe your vision..."
              className="flex-1 p-4 bg-transparent text-white placeholder:text-white/20 focus:outline-none text-lg font-light tracking-wide"
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading || !prompt.trim()}
              className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white font-medium rounded-lg border border-white/5 transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95 ml-2 my-1 sm:my-0"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span className="text-sm">Generating</span>
                </div>
              ) : (
                <span className="text-sm">Generate</span>
              )}
            </button>
          </div>
        </div>

        {/* Image Display Area */}
        <div className="w-full aspect-square md:aspect-[16/9] relative rounded-2xl overflow-hidden bg-[#121212] border border-white/5 shadow-2xl group transition-all duration-500 hover:border-white/10">
          {isLoading ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 z-20">
              <div className="relative w-24 h-24">
                <div className="absolute inset-0 rounded-full border-t-2 border-purple-500 animate-spin"></div>
                <div className="absolute inset-2 rounded-full border-r-2 border-blue-500 animate-spin" style={{ animationDelay: '150ms' }}></div>
                <div className="absolute inset-4 rounded-full border-b-2 border-white/50 animate-spin" style={{ animationDelay: '300ms' }}></div>
              </div>
              <p className="text-white/50 font-light tracking-widest animate-pulse text-sm uppercase">
                Creating your masterpiece...
              </p>
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent animate-pulse-glow" />
            </div>
          ) : imageUrl ? (
            <div className="relative w-full h-full group">
              <img
                src={imageUrl}
                alt="Generated result"
                className="w-full h-full object-cover animate-fade-in"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <button 
                  onClick={() => window.open(imageUrl, '_blank')}
                  className="text-white/80 hover:text-white text-sm font-light border-b border-transparent hover:border-white/50 transition-all"
                >
                  View Full Resolution
                </button>
              </div>
            </div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-white/20">
              <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center">
                <svg
                  className="w-10 h-10 opacity-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <p className="text-lg font-light tracking-wide">Ready to create</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}