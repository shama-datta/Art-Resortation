/**
 * Dual Sequential Pipeline Studio
 * Stage 1: CNN Autoencoder Art Restoration
 * Stage 2: VGG Neural Style Transfer Synthesis
 * Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
 */

import React, { useState, useRef } from 'react';
import { DAMAGED_ARTWORKS, STYLE_PRESETS } from '../data/sampleArtworks';
import { performArtRestoration, renderStyleTransfer } from '../utils/imageProcessing';
import { Zap, Play, ArrowRight, CheckCircle2, Download, RefreshCw, Layers } from 'lucide-react';

export const PipelineStudio: React.FC = () => {
  const [selectedDamaged, setSelectedDamaged] = useState(DAMAGED_ARTWORKS[0]);
  const [selectedStyle, setSelectedStyle] = useState(STYLE_PRESETS[0]);

  const [isProcessing, setIsProcessing] = useState(false);
  const [stage, setStage] = useState<'idle' | 'restoring' | 'stylizing' | 'completed'>('idle');

  const sourceCanvasRef = useRef<HTMLCanvasElement>(null);
  const restoredCanvasRef = useRef<HTMLCanvasElement>(null);
  const styleCanvasRef = useRef<HTMLCanvasElement>(null);
  const finalCanvasRef = useRef<HTMLCanvasElement>(null);

  // Run Sequential Dual Pipeline
  const runFullPipeline = () => {
    setIsProcessing(true);
    setStage('restoring');

    // Step 1: Load Damaged Image
    const imgDamaged = new Image();
    imgDamaged.crossOrigin = 'anonymous';
    imgDamaged.src = selectedDamaged.imageUrl;

    imgDamaged.onload = () => {
      const srcCanvas = sourceCanvasRef.current;
      if (!srcCanvas) return;

      const w = 600;
      const h = Math.round((imgDamaged.naturalHeight / imgDamaged.naturalWidth) * w) || 600;

      srcCanvas.width = w;
      srcCanvas.height = h;

      const ctxSrc = srcCanvas.getContext('2d');
      if (ctxSrc) ctxSrc.drawImage(imgDamaged, 0, 0, w, h);

      // Perform Stage 1 Restoration
      setTimeout(() => {
        const { restoredCanvas } = performArtRestoration(srcCanvas, {
          modelArchitecture: 'cnn_autoencoder',
          inpaintingAlgorithm: 'telea',
          maskSensitivity: 60,
          inpaintingRadius: 4,
          denoiseStrength: 30,
          colorEnhancement: 50,
          contrastBoost: 20,
          iterations: 50,
        });

        const rCanvas = restoredCanvasRef.current;
        if (rCanvas) {
          rCanvas.width = restoredCanvas.width;
          rCanvas.height = restoredCanvas.height;
          const ctxRest = rCanvas.getContext('2d');
          if (ctxRest) ctxRest.drawImage(restoredCanvas, 0, 0);
        }

        setStage('stylizing');

        // Step 2: Load Style Reference & Perform Stage 2 Style Transfer
        const imgStyle = new Image();
        imgStyle.crossOrigin = 'anonymous';
        imgStyle.src = selectedStyle.imageUrl;

        imgStyle.onload = () => {
          const sCanvas = styleCanvasRef.current;
          if (!sCanvas) return;

          sCanvas.width = w;
          sCanvas.height = h;

          const ctxStyle = sCanvas.getContext('2d');
          if (ctxStyle) ctxStyle.drawImage(imgStyle, 0, 0, w, h);

          setTimeout(() => {
            const stylized = renderStyleTransfer(restoredCanvas, sCanvas, 0.85, {
              styleWeight: 1e6,
              contentWeight: 1.0,
              tvWeight: 1e-3,
              iterations: 100,
              learningRate: 0.02,
              optimizer: 'lbfgs',
              vggLayers: { content: ['conv4_2'], style: ['conv1_1', 'conv2_1'] },
              preserveColor: false,
            });

            const fCanvas = finalCanvasRef.current;
            if (fCanvas) {
              fCanvas.width = stylized.width;
              fCanvas.height = stylized.height;
              const ctxFinal = fCanvas.getContext('2d');
              if (ctxFinal) ctxFinal.drawImage(stylized, 0, 0);
            }

            setStage('completed');
            setIsProcessing(false);
          }, 800);
        };
      }, 800);
    };
  };

  const downloadFinalMasterpiece = () => {
    const fCanvas = finalCanvasRef.current;
    if (!fCanvas) return;

    const link = document.createElement('a');
    link.download = `restored_and_stylized_masterpiece.png`;
    link.href = fCanvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      {/* Hidden Canvases */}
      <canvas ref={sourceCanvasRef} className="hidden" />
      <canvas ref={styleCanvasRef} className="hidden" />

      {/* Header */}
      <div className="bg-white border border-[#D1CEC7] p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#8C8984] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
            <Zap className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>End-to-End Deep Learning Conservation & Artistry</span>
          </div>
          <h2 className="text-2xl font-serif italic font-semibold text-[#1A1A1A]">Dual Sequential Pipeline</h2>
          <p className="text-xs text-[#8C8984] mt-1 max-w-2xl">
            A seamless multi-stage deep learning pipeline: First repair craquelure, masonry fractures, & stone fading via CNN Autoencoders, then reimagine the restored canvas using VGG-19 Style Transfer.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={runFullPipeline}
            disabled={isProcessing}
            className="flex items-center gap-2 px-5 py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-widest font-bold transition hover:bg-[#333333] disabled:opacity-50"
          >
            {isProcessing ? <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#C4A484]" /> : <Play className="w-3.5 h-3.5 fill-white" />}
            <span>Execute Dual Pipeline</span>
          </button>

          {stage === 'completed' && (
            <button
              onClick={downloadFinalMasterpiece}
              className="flex items-center gap-2 px-5 py-3 bg-[#C4A484] text-white text-[11px] uppercase tracking-widest font-bold transition hover:bg-[#b09273]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save Final Output</span>
            </button>
          )}
        </div>
      </div>

      {/* Selection Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border border-[#D1CEC7] p-5">
        <div className="space-y-1.5">
          <label className="text-[12px] font-serif italic text-[#1A1A1A] block">Source Damaged Art</label>
          <select
            value={selectedDamaged.id}
            onChange={(e) => setSelectedDamaged(DAMAGED_ARTWORKS.find((a) => a.id === e.target.value) || DAMAGED_ARTWORKS[0])}
            className="w-full bg-[#FAF9F6] border border-[#D1CEC7] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
          >
            {DAMAGED_ARTWORKS.map((art) => (
              <option key={art.id} value={art.id}>
                {art.title} ({art.artist})
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-[12px] font-serif italic text-[#1A1A1A] block">Target Style Reference</label>
          <select
            value={selectedStyle.id}
            onChange={(e) => setSelectedStyle(STYLE_PRESETS.find((s) => s.id === e.target.value) || STYLE_PRESETS[0])}
            className="w-full bg-[#FAF9F6] border border-[#D1CEC7] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
          >
            {STYLE_PRESETS.map((style) => (
              <option key={style.id} value={style.id}>
                {style.title} ({style.artist})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Sequential Pipeline Process Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Stage 1: Damaged Input */}
        <div className="bg-white border border-[#D1CEC7] p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-2">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#8C8984] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#1A1A1A]" />
              <span>1. Damaged Source</span>
            </span>
            <span className="text-[10px] font-mono text-[#1A1A1A] bg-[#FAF9F6] px-2 py-0.5 border border-[#D1CEC7]">Input</span>
          </div>

          <div className="h-56 bg-[#E8E6E1] border border-[#D1CEC7] p-2 flex items-center justify-center">
            <img src={selectedDamaged.imageUrl} alt="Damaged" className="h-full object-cover border border-[#D1CEC7]" />
          </div>

          <p className="text-xs text-[#8C8984] font-serif italic">{selectedDamaged.description}</p>
        </div>

        {/* Stage 2: CNN Autoencoder Restored */}
        <div className="bg-white border border-[#D1CEC7] p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-2">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#8C8984] flex items-center gap-1.5">
              <RefreshCw className={`w-3.5 h-3.5 text-[#C4A484] ${stage === 'restoring' ? 'animate-spin' : ''}`} />
              <span>2. CNN Restored</span>
            </span>
            {stage === 'stylizing' || stage === 'completed' ? (
              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 border border-emerald-200 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Done
              </span>
            ) : (
              <span className="text-[10px] font-mono text-[#C4A484] bg-[#FAF9F6] px-2 py-0.5 border border-[#D1CEC7]">Stage 1</span>
            )}
          </div>

          <div className="h-56 bg-[#E8E6E1] border border-[#D1CEC7] p-2 flex items-center justify-center">
            <canvas ref={restoredCanvasRef} className="h-full max-w-full object-contain" />
          </div>

          <p className="text-xs text-[#8C8984] font-serif italic">Surface craquelure repaired, CLAHE pigment balance restored.</p>
        </div>

        {/* Stage 3: VGG Neural Style Transfer Output */}
        <div className="bg-white border border-[#D1CEC7] p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-2">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#8C8984] flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#C4A484]" />
              <span>3. VGG Stylized</span>
            </span>
            {stage === 'completed' && (
              <span className="text-[10px] font-mono text-[#1A1A1A] bg-[#FAF9F6] px-2 py-0.5 border border-[#D1CEC7] flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-[#C4A484]" /> Ready
              </span>
            )}
          </div>

          <div className="h-56 bg-[#E8E6E1] border border-[#D1CEC7] p-2 flex items-center justify-center">
            <canvas ref={finalCanvasRef} className="h-full max-w-full object-contain" />
          </div>

          <p className="text-xs text-[#8C8984] font-serif italic">Synthesized using Gram matrix style representation from {selectedStyle.artist}.</p>
        </div>
      </div>
    </div>
  );
};
