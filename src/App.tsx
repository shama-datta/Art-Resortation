/**
 * Main Application Component
 * Art Restoration & Neural Style Transfer System
 * Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
 */

import React, { useState } from 'react';
import { AppMode } from './types';
import { Header } from './components/Header';
import { RestorationStudio } from './components/RestorationStudio';
import { StyleTransferStudio } from './components/StyleTransferStudio';
import { PipelineStudio } from './components/PipelineStudio';
import { DamageSimulator } from './components/DamageSimulator';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { CodeExplorer } from './components/CodeExplorer';
import { GeminiArtAssistant } from './components/GeminiArtAssistant';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Award } from 'lucide-react';

export default function App() {
  const [currentMode, setCurrentMode] = useState<AppMode>('restoration');
  const [customRestorationImage, setCustomRestorationImage] = useState<string | null>(null);

  const handleSendDamageToRestoration = (imageDataUrl: string) => {
    setCustomRestorationImage(imageDataUrl);
    setCurrentMode('restoration');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] flex flex-col font-sans selection:bg-[#C4A484] selection:text-white">
      {/* Top Navigation Bar with Developer Credit */}
      <Header currentMode={currentMode} onSelectMode={setCurrentMode} />

      {/* Main Mode Viewport */}
      <main className="flex-1 pb-12">
        <AnimatePresence mode="wait">
          {currentMode === 'restoration' && (
            <motion.div
              key="restoration"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <RestorationStudio />
            </motion.div>
          )}

          {currentMode === 'style_transfer' && (
            <motion.div
              key="style_transfer"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <StyleTransferStudio />
            </motion.div>
          )}

          {currentMode === 'pipeline' && (
            <motion.div
              key="pipeline"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <PipelineStudio />
            </motion.div>
          )}

          {currentMode === 'damage_lab' && (
            <motion.div
              key="damage_lab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <DamageSimulator onSendToRestoration={handleSendDamageToRestoration} />
            </motion.div>
          )}

          {currentMode === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <AnalyticsPanel />
            </motion.div>
          )}

          {currentMode === 'codebase' && (
            <motion.div
              key="codebase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <CodeExplorer />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Gemini AI Conservation Assistant Widget */}
        <GeminiArtAssistant />
      </main>

      {/* Footer Status Bar */}
      <footer className="bg-[#1A1A1A] text-white border-t border-[#333333] py-5 px-6 text-xs font-mono">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2.5">
            <Award className="w-4 h-4 text-[#C4A484] shrink-0" />
            <span className="text-[11px] uppercase tracking-widest text-[#FAF9F6]">
              Developed by: <strong className="text-[#C4A484] font-bold">Shama S D</strong> | AI Engineer | <span className="text-[#D1CEC7]">iPEC Solutions Private Limited</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-[#8C8984] text-[10px] tracking-widest uppercase">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              PyTorch Core Ready
            </span>
            <span>|</span>
            <span>OpenCV Pre-processor Active</span>
            <span>|</span>
            <span className="text-[#C4A484]">Session ID: 8XF-RESTORE-2024</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
