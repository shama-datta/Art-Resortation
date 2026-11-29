/**
 * Application Header & Navigation Component
 * Artistic Flair Design Theme
 * Includes Developer attribution:
 * "Developed by: Shama S D , AI engineer, iPEC Solutions Private Limited"
 */

import React from 'react';
import { AppMode } from '../types';
import { Sparkles, Wrench, Palette, Zap, Paintbrush, BarChart3, Code2, Award, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  currentMode: AppMode;
  onSelectMode: (mode: AppMode) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentMode, onSelectMode }) => {
  return (
    <header className="bg-white border-b border-[#D1CEC7] text-[#1A1A1A] sticky top-0 z-50 shadow-xs">
      {/* Top Banner with Developer Credit */}
      <div className="bg-[#1A1A1A] text-white px-6 py-2 border-b border-[#2A2A2A] text-xs flex flex-wrap justify-between items-center font-mono">
        <div className="flex items-center gap-2 tracking-wide text-[#FAF9F6]">
          <Award className="w-3.5 h-3.5 text-[#C4A484] shrink-0" />
          <span className="text-[11px] uppercase tracking-widest">
            Developed by: <strong className="text-[#C4A484] font-semibold">Shama S D</strong> | AI Engineer | <span className="text-[#D1CEC7]">iPEC Solutions Private Limited</span>
          </span>
        </div>
        <div className="flex items-center gap-4 text-[#8C8984] text-[10px] tracking-widest uppercase">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            PyTorch Core Ready
          </span>
          <span className="hidden md:inline text-[#4a4a4a]">|</span>
          <span className="hidden md:inline flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#C4A484]" />
            OpenCV Inpainting Active
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand Title */}
        <div className="flex items-center gap-3.5 cursor-pointer group" onClick={() => onSelectMode('restoration')}>
          <div className="w-10 h-10 border border-[#1A1A1A] bg-[#1A1A1A] text-white flex items-center justify-center transition-transform group-hover:bg-[#C4A484] group-hover:border-[#C4A484]">
            <Sparkles className="w-5 h-5 text-[#FAF9F6]" />
          </div>
          <div>
            <h1 className="text-xl font-serif italic font-semibold tracking-tight text-[#1A1A1A]">
              ARTIST.AI <span className="text-[#C4A484] tracking-tighter not-italic font-sans text-sm font-semibold">— Neural Restoration Lab</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#8C8984] font-medium">
              CNN Autoencoders • VGG-19 • OpenCV Inpainting
            </p>
          </div>
        </div>

        {/* Mode Selector Tabs */}
        <nav className="flex flex-wrap items-center gap-1.5 bg-[#FAF9F6] p-1.5 border border-[#D1CEC7]">
          <button
            onClick={() => onSelectMode('restoration')}
            className={`flex items-center gap-2 px-3 py-1.5 text-[11px] uppercase tracking-widest font-bold transition-all ${
              currentMode === 'restoration'
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'text-[#1A1A1A] hover:bg-[#E8E6E1]'
            }`}
          >
            <Wrench className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Restoration</span>
          </button>

          <button
            onClick={() => onSelectMode('style_transfer')}
            className={`flex items-center gap-2 px-3 py-1.5 text-[11px] uppercase tracking-widest font-bold transition-all ${
              currentMode === 'style_transfer'
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'text-[#1A1A1A] hover:bg-[#E8E6E1]'
            }`}
          >
            <Palette className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Style Transfer</span>
          </button>

          <button
            onClick={() => onSelectMode('pipeline')}
            className={`flex items-center gap-2 px-3 py-1.5 text-[11px] uppercase tracking-widest font-bold transition-all ${
              currentMode === 'pipeline'
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'text-[#1A1A1A] hover:bg-[#E8E6E1]'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Dual Pipeline</span>
          </button>

          <button
            onClick={() => onSelectMode('damage_lab')}
            className={`flex items-center gap-2 px-3 py-1.5 text-[11px] uppercase tracking-widest font-bold transition-all ${
              currentMode === 'damage_lab'
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'text-[#1A1A1A] hover:bg-[#E8E6E1]'
            }`}
          >
            <Paintbrush className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Damage Lab</span>
          </button>

          <button
            onClick={() => onSelectMode('analytics')}
            className={`flex items-center gap-2 px-3 py-1.5 text-[11px] uppercase tracking-widest font-bold transition-all ${
              currentMode === 'analytics'
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'text-[#1A1A1A] hover:bg-[#E8E6E1]'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Metrics & Models</span>
          </button>

          <button
            onClick={() => onSelectMode('codebase')}
            className={`flex items-center gap-2 px-3 py-1.5 text-[11px] uppercase tracking-widest font-bold transition-all ${
              currentMode === 'codebase'
                ? 'bg-[#1A1A1A] text-white shadow-sm'
                : 'text-[#1A1A1A] hover:bg-[#E8E6E1]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Codebase</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
