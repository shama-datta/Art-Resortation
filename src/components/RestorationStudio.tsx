/**
 * Art Restoration Studio Component
 * Handles CNN Autoencoder Inpainting & OpenCV Restoration
 * Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
 */

import React, { useState, useRef, useEffect } from 'react';
import { RestorationParams, ProcessMetrics, SampleArtwork } from '../types';
import { DAMAGED_ARTWORKS } from '../data/sampleArtworks';
import { performArtRestoration } from '../utils/imageProcessing';
import { Wrench, Upload, RefreshCw, Download, Sliders, ShieldCheck, Cpu, Layers, Sparkles } from 'lucide-react';

export const RestorationStudio: React.FC = () => {
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'painting' | 'architecture'>('all');
  const [selectedArtwork, setSelectedArtwork] = useState<SampleArtwork>(DAMAGED_ARTWORKS[0]);
  const [customImage, setCustomImage] = useState<string | null>(null);

  const [params, setParams] = useState<RestorationParams>({
    modelArchitecture: 'cnn_autoencoder',
    inpaintingAlgorithm: 'telea',
    maskSensitivity: 60,
    inpaintingRadius: 4,
    denoiseStrength: 30,
    colorEnhancement: 55,
    contrastBoost: 20,
    iterations: 50,
    edgePreservationSensitivity: 75,
    facadeSymmetryAlignment: true,
  });

  const filteredArtworks = DAMAGED_ARTWORKS.filter((art) => {
    if (categoryFilter === 'all') return true;
    return art.category === categoryFilter;
  });

  const [metrics, setMetrics] = useState<ProcessMetrics | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'restored' | 'mask' | 'original' | 'split'>('split');

  const sourceCanvasRef = useRef<HTMLCanvasElement>(null);
  const outputCanvasRef = useRef<HTMLCanvasElement>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement>(null);

  // Load and render image onto source canvas
  useEffect(() => {
    const imageUrl = customImage || selectedArtwork.imageUrl;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageUrl;

    img.onload = () => {
      const srcCanvas = sourceCanvasRef.current;
      if (!srcCanvas) return;

      const width = Math.min(800, img.naturalWidth || 600);
      const height = Math.round((img.naturalHeight / img.naturalWidth) * width) || 600;

      srcCanvas.width = width;
      srcCanvas.height = height;

      const ctx = srcCanvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        runRestoration();
      }
    };
  }, [selectedArtwork, customImage]);

  // Execute Restoration Pipeline
  const runRestoration = () => {
    const srcCanvas = sourceCanvasRef.current;
    if (!srcCanvas) return;

    setIsProcessing(true);

    setTimeout(() => {
      const { restoredCanvas, maskCanvas, metrics: resMetrics } = performArtRestoration(srcCanvas, params);

      // Render output canvas
      const outCanvas = outputCanvasRef.current;
      if (outCanvas) {
        outCanvas.width = restoredCanvas.width;
        outCanvas.height = restoredCanvas.height;
        const ctxOut = outCanvas.getContext('2d');
        if (ctxOut) ctxOut.drawImage(restoredCanvas, 0, 0);
      }

      // Render mask canvas
      const mCanvas = maskCanvasRef.current;
      if (mCanvas) {
        mCanvas.width = maskCanvas.width;
        mCanvas.height = maskCanvas.height;
        const ctxMask = mCanvas.getContext('2d');
        if (ctxMask) ctxMask.drawImage(maskCanvas, 0, 0);
      }

      setMetrics(resMetrics);
      setIsProcessing(false);
    }, 120);
  };

  // Re-run whenever params change
  useEffect(() => {
    if (sourceCanvasRef.current) {
      runRestoration();
    }
  }, [params]);

  // Handle Custom Image Upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Download Restored Image
  const downloadRestoredImage = () => {
    const outCanvas = outputCanvasRef.current;
    if (!outCanvas) return;

    const link = document.createElement('a');
    link.download = `restored_artwork_${selectedArtwork.id}.png`;
    link.href = outCanvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      {/* Studio Banner */}
      <div className="bg-white border border-[#D1CEC7] p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#8C8984] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
            <Cpu className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>CNN Autoencoder & Inpainting Engine</span>
          </div>
          <h2 className="text-2xl font-serif italic font-semibold text-[#1A1A1A]">Digital Art & Architecture Restoration Lab</h2>
          <p className="text-xs text-[#8C8984] mt-1 max-w-2xl">
            Reconstruct damaged paintings, frescoes, ancient monuments, & architectural facades using deep convolutional autoencoders & OpenCV edge-guided inpainting algorithms.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 px-4 py-3 bg-white text-[#1A1A1A] text-[11px] uppercase tracking-widest font-bold border border-[#D1CEC7] hover:bg-[#FAF9F6] cursor-pointer transition">
            <Upload className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Upload Custom Photo</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
          </label>

          <button
            onClick={downloadRestoredImage}
            disabled={!metrics}
            className="flex items-center gap-2 px-5 py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-widest font-bold transition hover:bg-[#333333] disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Export Restored</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Control Panel + Canvas Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Sample Selector & Hyperparameters */}
        <div className="lg:col-span-4 space-y-6">
          {/* Preset Category Selector */}
          <div className="bg-white border border-[#D1CEC7] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C8984] font-bold">Source Heritage Catalog</span>
              <span className="text-[10px] font-mono text-[#C4A484]">{filteredArtworks.length} PRESETS</span>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex bg-[#FAF9F6] border border-[#D1CEC7] p-1 gap-1 text-[10px] uppercase font-bold tracking-wider">
              <button
                onClick={() => setCategoryFilter('all')}
                className={`flex-1 py-1.5 transition ${
                  categoryFilter === 'all' ? 'bg-[#1A1A1A] text-white' : 'text-[#8C8984] hover:text-[#1A1A1A]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setCategoryFilter('painting')}
                className={`flex-1 py-1.5 transition ${
                  categoryFilter === 'painting' ? 'bg-[#1A1A1A] text-white' : 'text-[#8C8984] hover:text-[#1A1A1A]'
                }`}
              >
                Paintings
              </button>
              <button
                onClick={() => setCategoryFilter('architecture')}
                className={`flex-1 py-1.5 transition ${
                  categoryFilter === 'architecture' ? 'bg-[#1A1A1A] text-white' : 'text-[#8C8984] hover:text-[#1A1A1A]'
                }`}
              >
                Architecture
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {filteredArtworks.map((art) => (
                <button
                  key={art.id}
                  onClick={() => {
                    setCustomImage(null);
                    setSelectedArtwork(art);
                  }}
                  className={`p-2 border text-left transition-all relative ${
                    !customImage && selectedArtwork.id === art.id
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                      : 'border-[#D1CEC7] bg-white text-[#1A1A1A] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <span className="absolute top-1 right-1 text-[8px] font-mono px-1 py-0.2 bg-[#FAF9F6] text-[#1A1A1A] border border-[#D1CEC7] uppercase">
                    {art.category === 'architecture' ? 'Arch' : 'Art'}
                  </span>
                  <img src={art.imageUrl} alt={art.title} className="w-full h-16 object-cover mb-2 border border-[#D1CEC7]" />
                  <p className="text-[11px] font-serif italic font-semibold truncate leading-tight">{art.title}</p>
                  <p className={`text-[9px] uppercase tracking-wider truncate mt-0.5 ${!customImage && selectedArtwork.id === art.id ? 'text-[#C4A484]' : 'text-[#8C8984]'}`}>{art.artist}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Hyperparameter Controls */}
          <div className="bg-white border border-[#D1CEC7] p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-3">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C8984] font-bold flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-[#C4A484]" />
                <span>Hyperparameters & Structural Guides</span>
              </span>
              <button
                onClick={runRestoration}
                className="text-[11px] font-serif italic underline text-[#1A1A1A] hover:text-[#C4A484] flex items-center gap-1"
              >
                <RefreshCw className={`w-3 h-3 ${isProcessing ? 'animate-spin text-[#C4A484]' : ''}`} />
                <span>Re-run</span>
              </button>
            </div>

            {/* Architecture Selector */}
            <div className="space-y-1.5">
              <label className="text-[12px] font-serif italic text-[#1A1A1A] flex items-center justify-between">
                <span>Model Architecture</span>
                <span className="text-[10px] font-mono text-[#8C8984]">CNN</span>
              </label>
              <select
                value={params.modelArchitecture}
                onChange={(e) =>
                  setParams({ ...params, modelArchitecture: e.target.value as RestorationParams['modelArchitecture'] })
                }
                className="w-full bg-[#FAF9F6] border border-[#D1CEC7] p-2.5 text-xs text-[#1A1A1A] font-sans focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="cnn_autoencoder">Symmetric CNN Autoencoder (ResNet Skip)</option>
                <option value="unet_inpainter">U-Net Deep Inpainter (Encoder-Decoder)</option>
                <option value="deep_image_prior">Deep Image Prior (Unsupervised DIP)</option>
              </select>
            </div>

            {/* Inpainting Algorithm */}
            <div className="space-y-1.5">
              <label className="text-[12px] font-serif italic text-[#1A1A1A] flex items-center justify-between">
                <span>Inpainting Algorithm</span>
                <span className="text-[10px] font-mono text-[#8C8984]">OPENCV</span>
              </label>
              <select
                value={params.inpaintingAlgorithm}
                onChange={(e) =>
                  setParams({ ...params, inpaintingAlgorithm: e.target.value as RestorationParams['inpaintingAlgorithm'] })
                }
                className="w-full bg-[#FAF9F6] border border-[#D1CEC7] p-2.5 text-xs text-[#1A1A1A] font-sans focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="telea">Fast Marching Telea Method (Paintings/Stone)</option>
                <option value="navier_stokes">Navier-Stokes Fluid Dynamics (Smooth Facades)</option>
                <option value="deep_learning">Deep Learning Structural Edge Inpainter</option>
              </select>
            </div>

            {/* Sliders */}
            <div className="space-y-4 pt-2">
              {/* Crack & Mask Sensitivity */}
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-[12px] font-serif italic text-[#1A1A1A]">Defect Mask Sensitivity</label>
                  <span className="text-[10px] font-mono text-[#8C8984]">{params.maskSensitivity}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="90"
                  value={params.maskSensitivity}
                  onChange={(e) => setParams({ ...params, maskSensitivity: Number(e.target.value) })}
                  className="w-full accent-[#C4A484]"
                />
              </div>

              {/* Architectural Edge Preservation Sensitivity */}
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-[12px] font-serif italic text-[#1A1A1A]">Architectural Edge Retention (Canny)</label>
                  <span className="text-[10px] font-mono text-[#8C8984]">{params.edgePreservationSensitivity || 75}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={params.edgePreservationSensitivity || 75}
                  onChange={(e) => setParams({ ...params, edgePreservationSensitivity: Number(e.target.value) })}
                  className="w-full accent-[#C4A484]"
                />
              </div>

              {/* Inpainting Radius */}
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-[12px] font-serif italic text-[#1A1A1A]">Kernel Neighborhood Radius</label>
                  <span className="text-[10px] font-mono text-[#8C8984]">{params.inpaintingRadius} px</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={params.inpaintingRadius}
                  onChange={(e) => setParams({ ...params, inpaintingRadius: Number(e.target.value) })}
                  className="w-full accent-[#C4A484]"
                />
              </div>

              {/* CLAHE Color Restoration */}
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-[12px] font-serif italic text-[#1A1A1A]">CLAHE Pigment & Stone Tone Balance</label>
                  <span className="text-[10px] font-mono text-[#8C8984]">{params.colorEnhancement}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={params.colorEnhancement}
                  onChange={(e) => setParams({ ...params, colorEnhancement: Number(e.target.value) })}
                  className="w-full accent-[#C4A484]"
                />
              </div>

              {/* Contrast Boost */}
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-[12px] font-serif italic text-[#1A1A1A]">Luminance & Contrast Boost</label>
                  <span className="text-[10px] font-mono text-[#8C8984]">{params.contrastBoost}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={params.contrastBoost}
                  onChange={(e) => setParams({ ...params, contrastBoost: Number(e.target.value) })}
                  className="w-full accent-[#C4A484]"
                />
              </div>
            </div>

            <button
              onClick={runRestoration}
              className="w-full mt-2 bg-[#1A1A1A] text-white py-3.5 text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#333333] transition"
            >
              Run Inference
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Canvas & Metrics */}
        <div className="lg:col-span-8 space-y-6">
          {/* Display Mode Tabs */}
          <div className="bg-white border border-[#D1CEC7] p-6 space-y-5">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-[#F0EFEA] pb-4 gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8984] font-bold block">Visualization Viewport</span>
                <h3 className="text-xl font-serif italic font-semibold text-[#1A1A1A]">
                  Artifact: <span className="not-italic text-[#C4A484] font-sans text-lg">{selectedArtwork.title}</span>
                </h3>
              </div>

              <div className="flex items-center gap-1 bg-[#FAF9F6] p-1 border border-[#D1CEC7]">
                <button
                  onClick={() => setActiveTab('split')}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold transition ${
                    activeTab === 'split' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A] hover:bg-[#E8E6E1]'
                  }`}
                >
                  Side-by-Side
                </button>
                <button
                  onClick={() => setActiveTab('restored')}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold transition ${
                    activeTab === 'restored' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A] hover:bg-[#E8E6E1]'
                  }`}
                >
                  Restored
                </button>
                <button
                  onClick={() => setActiveTab('mask')}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold transition ${
                    activeTab === 'mask' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A] hover:bg-[#E8E6E1]'
                  }`}
                >
                  Defect Mask
                </button>
                <button
                  onClick={() => setActiveTab('original')}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-bold transition ${
                    activeTab === 'original' ? 'bg-[#1A1A1A] text-white' : 'text-[#1A1A1A] hover:bg-[#E8E6E1]'
                  }`}
                >
                  Original
                </button>
              </div>
            </div>

            {/* Hidden Source Canvas */}
            <canvas ref={sourceCanvasRef} className="hidden" />

            {/* Viewport Render Area */}
            <div className="bg-[#E8E6E1] p-4 border border-[#D1CEC7] min-h-[400px] flex items-center justify-center relative overflow-hidden">
              {isProcessing && (
                <div className="absolute inset-0 bg-white/90 backdrop-blur-xs z-20 flex flex-col items-center justify-center space-y-2">
                  <RefreshCw className="w-8 h-8 text-[#C4A484] animate-spin" />
                  <span className="text-[11px] uppercase tracking-widest text-[#1A1A1A] font-mono">Running Neural Autoencoder...</span>
                </div>
              )}

              {activeTab === 'split' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                  <div className="space-y-2 text-center">
                    <span className="inline-block bg-white border border-[#D1CEC7] px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">
                      Original (Damaged)
                    </span>
                    <div className="border border-[#D1CEC7] bg-white p-2 flex items-center justify-center">
                      <img src={customImage || selectedArtwork.imageUrl} alt="Damaged" className="max-h-[350px] object-contain" />
                    </div>
                  </div>

                  <div className="space-y-2 text-center">
                    <span className="inline-block bg-[#C4A484] text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">
                      Neural Restoration
                    </span>
                    <div className="border border-[#D1CEC7] bg-white p-2 flex items-center justify-center">
                      <canvas ref={outputCanvasRef} className="max-h-[350px] max-w-full object-contain" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'restored' && (
                <div className="w-full flex flex-col items-center border border-[#D1CEC7] bg-white p-3">
                  <canvas ref={outputCanvasRef} className="max-h-[440px] max-w-full object-contain" />
                </div>
              )}

              {activeTab === 'mask' && (
                <div className="w-full flex flex-col items-center border border-[#D1CEC7] bg-black p-3">
                  <canvas ref={maskCanvasRef} className="max-h-[440px] max-w-full object-contain" />
                </div>
              )}

              {activeTab === 'original' && (
                <div className="w-full flex flex-col items-center border border-[#D1CEC7] bg-white p-3">
                  <img src={customImage || selectedArtwork.imageUrl} alt="Original" className="max-h-[440px] max-w-full object-contain" />
                </div>
              )}
            </div>

            {/* Quantitative Metrics Bar - Matching Design Template */}
            {metrics && (
              <footer className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 bg-white border border-[#D1CEC7]">
                <div className="border-r border-[#F0EFEA] pr-3">
                  <span className="text-[9px] uppercase tracking-widest text-[#8C8984] block mb-1">PSNR Metric</span>
                  <span className="text-2xl font-mono leading-none tracking-tighter text-[#1A1A1A]">
                    {metrics.psnr}
                    <small className="text-[12px] text-[#8C8984] ml-1">dB</small>
                  </span>
                </div>
                <div className="border-r border-[#F0EFEA] pr-3">
                  <span className="text-[9px] uppercase tracking-widest text-[#8C8984] block mb-1">SSIM Score</span>
                  <span className="text-2xl font-mono leading-none tracking-tighter text-[#1A1A1A]">
                    {metrics.ssim}
                  </span>
                </div>
                <div className="border-r border-[#F0EFEA] pr-3">
                  <span className="text-[9px] uppercase tracking-widest text-[#8C8984] block mb-1">MSE Loss</span>
                  <span className="text-2xl font-mono leading-none tracking-tighter text-[#1A1A1A]">
                    {metrics.mse}
                  </span>
                </div>
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#8C8984] block mb-1">Restored Surface</span>
                  <span className="text-2xl font-mono leading-none tracking-tighter text-[#C4A484]">
                    {metrics.restoredAreaPercent}%
                  </span>
                </div>
              </footer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
