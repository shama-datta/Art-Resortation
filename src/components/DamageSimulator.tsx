/**
 * Interactive Damage Laboratory & Craquelure Canvas
 * Allows users to paint custom cracks, scratches, tears, and fading onto artwork
 * to test deep learning restoration autoencoders.
 * Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
 */

import React, { useState, useRef, useEffect } from 'react';
import { SampleArtwork } from '../types';
import { DAMAGED_ARTWORKS } from '../data/sampleArtworks';
import { applySyntheticDamage } from '../utils/imageProcessing';
import { Paintbrush, Eraser, RotateCcw, Wrench, Download, Sparkles, AlertTriangle } from 'lucide-react';

interface DamageSimulatorProps {
  onSendToRestoration: (customImageDataUrl: string) => void;
}

export const DamageSimulator: React.FC<DamageSimulatorProps> = ({ onSendToRestoration }) => {
  const [selectedArt, setSelectedArt] = useState<SampleArtwork>(DAMAGED_ARTWORKS[1]);
  const [activeTool, setActiveTool] = useState<'crack' | 'tear' | 'fade' | 'eraser'>('crack');
  const [brushSize, setBrushSize] = useState<number>(4);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const originalImageRef = useRef<HTMLImageElement | null>(null);

  // Load base image onto canvas
  const loadBaseImage = () => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = selectedArt.imageUrl;

    img.onload = () => {
      originalImageRef.current = img;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const width = 700;
      const height = Math.round((img.naturalHeight / img.naturalWidth) * width) || 600;

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (ctx) ctx.drawImage(img, 0, 0, width, height);
    };
  };

  useEffect(() => {
    loadBaseImage();
  }, [selectedArt]);

  // Handle Drawing Cracks/Damage on Canvas
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.beginPath();
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;

    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';

    if (activeTool === 'crack') {
      ctx.strokeStyle = 'rgba(20, 15, 10, 0.9)';
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    } else if (activeTool === 'tear') {
      ctx.strokeStyle = 'rgba(110, 80, 45, 0.7)';
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    } else if (activeTool === 'fade') {
      ctx.fillStyle = 'rgba(230, 225, 210, 0.15)';
      ctx.beginPath();
      ctx.arc(x, y, brushSize * 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (activeTool === 'eraser') {
      if (originalImageRef.current) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, y, brushSize * 4, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(originalImageRef.current, 0, 0, canvas.width, canvas.height);
        ctx.restore();
      }
    }
  };

  // Preset Synthetic Damage Generator
  const applyPresetDamage = (type: 'cracks' | 'fading' | 'tear_stain' | 'scratches' | 'masonry_crack' | 'stone_weathering' | 'spalling') => {
    const canvas = canvasRef.current;
    if (canvas) {
      if (type === 'masonry_crack' || type === 'spalling') {
        applySyntheticDamage(canvas, 'cracks', 85);
      } else if (type === 'stone_weathering') {
        applySyntheticDamage(canvas, 'fading', 75);
      } else {
        applySyntheticDamage(canvas, type, 65);
      }
    }
  };

  const sendToRestorer = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    onSendToRestoration(dataUrl);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      {/* Banner */}
      <div className="bg-white border border-[#D1CEC7] p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#8C8984] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
            <Paintbrush className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Interactive Stress Test Laboratory</span>
          </div>
          <h2 className="text-2xl font-serif italic font-semibold text-[#1A1A1A]">Art & Architectural Damage Simulator</h2>
          <p className="text-xs text-[#8C8984] mt-1 max-w-2xl">
            Simulate craquelure cracks, masonry structural fractures, stone weathering, and pigment fading on fine art & ancient monuments, then test them in the Autoencoder restoration engine.
          </p>
        </div>

        <button
          onClick={sendToRestorer}
          className="flex items-center gap-2 px-5 py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-widest font-bold transition hover:bg-[#333333]"
        >
          <Wrench className="w-3.5 h-3.5 text-[#C4A484]" />
          <span>Send to Restoration Lab</span>
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Tools Panel */}
        <div className="lg:col-span-4 space-y-6">
          {/* Drawing Tools */}
          <div className="bg-white border border-[#D1CEC7] p-5 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#8C8984] block pb-2 border-b border-[#F0EFEA]">
              Interactive Drawing Tools
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setActiveTool('crack')}
                className={`p-3 border text-xs font-serif italic flex items-center gap-2 transition ${
                  activeTool === 'crack' ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white' : 'border-[#D1CEC7] bg-white text-[#1A1A1A] hover:bg-[#FAF9F6]'
                }`}
              >
                <Paintbrush className="w-3.5 h-3.5" />
                <span>Draw Cracks</span>
              </button>

              <button
                onClick={() => setActiveTool('tear')}
                className={`p-3 border text-xs font-serif italic flex items-center gap-2 transition ${
                  activeTool === 'tear' ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white' : 'border-[#D1CEC7] bg-white text-[#1A1A1A] hover:bg-[#FAF9F6]'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Water Tear</span>
              </button>

              <button
                onClick={() => setActiveTool('fade')}
                className={`p-3 border text-xs font-serif italic flex items-center gap-2 transition ${
                  activeTool === 'fade' ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white' : 'border-[#D1CEC7] bg-white text-[#1A1A1A] hover:bg-[#FAF9F6]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Fade Pigment</span>
              </button>

              <button
                onClick={() => setActiveTool('eraser')}
                className={`p-3 border text-xs font-serif italic flex items-center gap-2 transition ${
                  activeTool === 'eraser' ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white' : 'border-[#D1CEC7] bg-white text-[#1A1A1A] hover:bg-[#FAF9F6]'
                }`}
              >
                <Eraser className="w-3.5 h-3.5" />
                <span>Repair Brush</span>
              </button>
            </div>

            {/* Brush Size */}
            <div className="space-y-2 pt-2 border-t border-[#F0EFEA]">
              <div className="flex justify-between items-center">
                <label className="text-[12px] font-serif italic text-[#1A1A1A]">Brush Radius</label>
                <span className="text-[10px] font-mono text-[#8C8984]">{brushSize} px</span>
              </div>
              <input
                type="range"
                min="1"
                max="15"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-full accent-[#C4A484]"
              />
            </div>

            <button
              onClick={loadBaseImage}
              className="w-full py-2.5 bg-white border border-[#D1CEC7] text-[#1A1A1A] text-[11px] uppercase tracking-widest font-bold transition hover:bg-[#FAF9F6] flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Canvas</span>
            </button>
          </div>

          {/* Preset Damage Generators */}
          <div className="bg-white border border-[#D1CEC7] p-5 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#8C8984] block pb-2 border-b border-[#F0EFEA]">Procedural Degradation Presets</span>
            
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-[#C4A484] tracking-wider block">Fine Art Defect Presets</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => applyPresetDamage('cracks')}
                  className="p-2.5 bg-[#FAF9F6] border border-[#D1CEC7] hover:border-[#1A1A1A] text-xs font-serif italic text-[#1A1A1A] text-left transition"
                >
                  + Surface Craquelure
                </button>
                <button
                  onClick={() => applyPresetDamage('fading')}
                  className="p-2.5 bg-[#FAF9F6] border border-[#D1CEC7] hover:border-[#1A1A1A] text-xs font-serif italic text-[#1A1A1A] text-left transition"
                >
                  + UV Pigment Fading
                </button>
                <button
                  onClick={() => applyPresetDamage('tear_stain')}
                  className="p-2.5 bg-[#FAF9F6] border border-[#D1CEC7] hover:border-[#1A1A1A] text-xs font-serif italic text-[#1A1A1A] text-left transition"
                >
                  + Humidity Water Stain
                </button>
                <button
                  onClick={() => applyPresetDamage('scratches')}
                  className="p-2.5 bg-[#FAF9F6] border border-[#D1CEC7] hover:border-[#1A1A1A] text-xs font-serif italic text-[#1A1A1A] text-left transition"
                >
                  + Canvas Scratches
                </button>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#F0EFEA]">
              <span className="text-[10px] uppercase font-bold text-[#C4A484] tracking-wider block">Architectural Degradation</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => applyPresetDamage('masonry_crack')}
                  className="p-2.5 bg-[#FAF9F6] border border-[#D1CEC7] hover:border-[#1A1A1A] text-xs font-serif italic text-[#1A1A1A] text-left transition"
                >
                  + Masonry Structural Fracture
                </button>
                <button
                  onClick={() => applyPresetDamage('stone_weathering')}
                  className="p-2.5 bg-[#FAF9F6] border border-[#D1CEC7] hover:border-[#1A1A1A] text-xs font-serif italic text-[#1A1A1A] text-left transition"
                >
                  + Stone Erosion & Weathering
                </button>
                <button
                  onClick={() => applyPresetDamage('spalling')}
                  className="p-2.5 bg-[#FAF9F6] border border-[#D1CEC7] hover:border-[#1A1A1A] text-xs font-serif italic text-[#1A1A1A] text-left transition"
                >
                  + Mortar Spalling & Soot
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Canvas Display */}
        <div className="lg:col-span-8 bg-white border border-[#D1CEC7] p-6 flex flex-col items-center justify-center space-y-4">
          <div className="w-full flex items-center justify-between text-xs text-[#8C8984] font-mono border-b border-[#F0EFEA] pb-3">
            <span>Draw directly on artwork to simulate environmental degradation</span>
            <span className="text-[#1A1A1A] font-bold uppercase">Active Tool: {activeTool}</span>
          </div>

          <div className="bg-[#E8E6E1] p-3 border border-[#D1CEC7] cursor-crosshair max-w-full overflow-hidden">
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onMouseMove={draw}
              className="max-h-[480px] max-w-full object-contain border border-[#D1CEC7]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
