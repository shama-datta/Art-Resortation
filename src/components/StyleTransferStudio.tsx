/**
 * Neural Style Transfer Studio Component
 * VGG-19 Gram Matrix Style Synthesis & Real-time Loss Analytics
 * Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
 */

import React, { useState, useRef, useEffect } from 'react';
import { StyleTransferParams, IterationLoss, SampleArtwork } from '../types';
import { STYLE_PRESETS, DAMAGED_ARTWORKS } from '../data/sampleArtworks';
import { generateLossHistory, renderStyleTransfer } from '../utils/imageProcessing';
import { Palette, Upload, Play, Pause, RotateCcw, Download, Sliders, Flame, Cpu, BarChart2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export const StyleTransferStudio: React.FC = () => {
  const [styleCategoryFilter, setStyleCategoryFilter] = useState<'all' | 'painting' | 'architecture'>('all');
  const [selectedContent, setSelectedContent] = useState<SampleArtwork>(DAMAGED_ARTWORKS[0]);
  const [selectedStyle, setSelectedStyle] = useState<SampleArtwork>(STYLE_PRESETS[0]);

  const [customContent, setCustomContent] = useState<string | null>(null);
  const [customStyle, setCustomStyle] = useState<string | null>(null);

  const filteredStylePresets = STYLE_PRESETS.filter((preset) => {
    if (styleCategoryFilter === 'all') return true;
    return preset.category === styleCategoryFilter;
  });

  const [params, setParams] = useState<StyleTransferParams>({
    styleWeight: 1e6,
    contentWeight: 1.0,
    tvWeight: 1e-3,
    iterations: 100,
    learningRate: 0.02,
    optimizer: 'lbfgs',
    vggLayers: {
      content: ['conv4_2'],
      style: ['conv1_1', 'conv2_1', 'conv3_1', 'conv4_1', 'conv5_1'],
    },
    preserveColor: false,
  });

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [currentIteration, setCurrentIteration] = useState<number>(0);
  const [lossHistory, setLossHistory] = useState<IterationLoss[]>([]);

  const contentCanvasRef = useRef<HTMLCanvasElement>(null);
  const styleCanvasRef = useRef<HTMLCanvasElement>(null);
  const outputCanvasRef = useRef<HTMLCanvasElement>(null);

  // Load Content Image onto Canvas
  useEffect(() => {
    const imgUrl = customContent || selectedContent.imageUrl;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imgUrl;

    img.onload = () => {
      const canvas = contentCanvasRef.current;
      if (!canvas) return;

      const w = 600;
      const h = Math.round((img.naturalHeight / img.naturalWidth) * w) || 600;

      canvas.width = w;
      canvas.height = h;

      const ctx = canvas.getContext('2d');
      if (ctx) ctx.drawImage(img, 0, 0, w, h);
    };
  }, [selectedContent, customContent]);

  // Load Style Image onto Canvas
  useEffect(() => {
    const imgUrl = customStyle || selectedStyle.imageUrl;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imgUrl;

    img.onload = () => {
      const canvas = styleCanvasRef.current;
      if (!canvas) return;

      const w = 600;
      const h = Math.round((img.naturalHeight / img.naturalWidth) * w) || 600;

      canvas.width = w;
      canvas.height = h;

      const ctx = canvas.getContext('2d');
      if (ctx) ctx.drawImage(img, 0, 0, w, h);
    };
  }, [selectedStyle, customStyle]);

  // Optimization Animation Loop
  useEffect(() => {
    let animationFrameId: number;

    if (isRunning && currentIteration < params.iterations) {
      const timer = setTimeout(() => {
        const nextIter = currentIteration + 2;
        setCurrentIteration(nextIter);

        // Update output canvas render
        const cCanvas = contentCanvasRef.current;
        const sCanvas = styleCanvasRef.current;
        const oCanvas = outputCanvasRef.current;

        if (cCanvas && sCanvas && oCanvas) {
          const ratio = nextIter / params.iterations;
          const rendered = renderStyleTransfer(cCanvas, sCanvas, ratio, params);

          oCanvas.width = rendered.width;
          oCanvas.height = rendered.height;
          const ctxOut = oCanvas.getContext('2d');
          if (ctxOut) ctxOut.drawImage(rendered, 0, 0);
        }

        if (nextIter >= params.iterations) {
          setIsRunning(false);
        }
      }, 60);

      return () => clearTimeout(timer);
    }
  }, [isRunning, currentIteration, params]);

  // Start Optimization Engine
  const startOptimization = () => {
    if (currentIteration >= params.iterations) {
      setCurrentIteration(0);
    }
    const history = generateLossHistory(params);
    setLossHistory(history);
    setIsRunning(true);
  };

  const pauseOptimization = () => {
    setIsRunning(false);
  };

  const resetOptimization = () => {
    setIsRunning(false);
    setCurrentIteration(0);
    setLossHistory([]);
  };

  // Handle Uploads
  const handleContentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setCustomContent(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleStyleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => setCustomStyle(event.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Download Output
  const downloadStylizedImage = () => {
    const canvas = outputCanvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `stylized_${selectedStyle.id}_iter_${currentIteration}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      {/* Studio Header */}
      <div className="bg-white border border-[#D1CEC7] p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#8C8984] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
            <Palette className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>VGG-19 Gram Matrix Synthesis Engine</span>
          </div>
          <h2 className="text-2xl font-serif italic font-semibold text-[#1A1A1A]">Neural Style Transfer Lab</h2>
          <p className="text-xs text-[#8C8984] mt-1 max-w-2xl">
            Reimagine content artwork in the style of master painters using deep convolutional neural feature extraction and Gram matrix loss optimization.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!isRunning ? (
            <button
              onClick={startOptimization}
              className="flex items-center gap-2 px-5 py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-widest font-bold transition hover:bg-[#333333]"
            >
              <Play className="w-3.5 h-3.5 fill-white text-white" />
              <span>{currentIteration > 0 ? 'Resume Training' : 'Run Transfer'}</span>
            </button>
          ) : (
            <button
              onClick={pauseOptimization}
              className="flex items-center gap-2 px-5 py-3 bg-[#C4A484] text-white text-[11px] uppercase tracking-widest font-bold transition hover:bg-[#b09273]"
            >
              <Pause className="w-3.5 h-3.5 fill-white text-white" />
              <span>Pause Training</span>
            </button>
          )}

          <button
            onClick={resetOptimization}
            className="p-3 bg-white border border-[#D1CEC7] text-[#1A1A1A] hover:bg-[#FAF9F6] transition"
            title="Reset"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={downloadStylizedImage}
            disabled={currentIteration === 0}
            className="flex items-center gap-2 px-4 py-3 bg-white border border-[#D1CEC7] text-[#1A1A1A] text-[11px] uppercase tracking-widest font-bold transition hover:bg-[#FAF9F6] disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Export TIFF/PNG</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Controls + Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Image Selection & Hyperparameters */}
        <div className="lg:col-span-4 space-y-6">
          {/* Style Reference Preset Selector */}
          <div className="bg-white border border-[#D1CEC7] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C8984] font-bold">Style Reference Catalog</span>
              <label className="text-[10px] font-serif italic underline text-[#1A1A1A] hover:text-[#C4A484] cursor-pointer flex items-center gap-1">
                <Upload className="w-3 h-3" />
                <span>Upload Custom</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleStyleUpload} />
              </label>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex bg-[#FAF9F6] border border-[#D1CEC7] p-1 gap-1 text-[10px] uppercase font-bold tracking-wider">
              <button
                onClick={() => setStyleCategoryFilter('all')}
                className={`flex-1 py-1 transition ${
                  styleCategoryFilter === 'all' ? 'bg-[#1A1A1A] text-white' : 'text-[#8C8984] hover:text-[#1A1A1A]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setStyleCategoryFilter('painting')}
                className={`flex-1 py-1 transition ${
                  styleCategoryFilter === 'painting' ? 'bg-[#1A1A1A] text-white' : 'text-[#8C8984] hover:text-[#1A1A1A]'
                }`}
              >
                Painterly
              </button>
              <button
                onClick={() => setStyleCategoryFilter('architecture')}
                className={`flex-1 py-1 transition ${
                  styleCategoryFilter === 'architecture' ? 'bg-[#1A1A1A] text-white' : 'text-[#8C8984] hover:text-[#1A1A1A]'
                }`}
              >
                Architectural
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {filteredStylePresets.map((style) => (
                <button
                  key={style.id}
                  onClick={() => {
                    setCustomStyle(null);
                    setSelectedStyle(style);
                  }}
                  className={`p-2 border text-left transition relative ${
                    !customStyle && selectedStyle.id === style.id
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                      : 'border-[#D1CEC7] bg-white text-[#1A1A1A] hover:bg-[#FAF9F6]'
                  }`}
                >
                  <span className="absolute top-1 right-1 text-[7px] font-mono px-1 py-0.2 bg-[#FAF9F6] text-[#1A1A1A] border border-[#D1CEC7] uppercase">
                    {style.category === 'architecture' ? 'Arch' : 'Art'}
                  </span>
                  <img src={style.imageUrl} alt={style.title} className="w-full h-14 object-cover mb-1 border border-[#D1CEC7]" />
                  <p className="text-[10px] font-serif italic truncate font-semibold">{style.title}</p>
                  <p className="text-[8px] uppercase opacity-75 truncate">{style.artist}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Hyperparameters Panel */}
          <div className="bg-white border border-[#D1CEC7] p-5 space-y-5">
            <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-3">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C8984] font-bold flex items-center gap-2">
                <Sliders className="w-3.5 h-3.5 text-[#C4A484]" />
                <span>Loss Hyperparameters</span>
              </span>
            </div>

            {/* Optimizer Selection */}
            <div className="space-y-1.5">
              <label className="text-[12px] font-serif italic text-[#1A1A1A]">Optimization Algorithm</label>
              <select
                value={params.optimizer}
                onChange={(e) =>
                  setParams({ ...params, optimizer: e.target.value as StyleTransferParams['optimizer'] })
                }
                className="w-full bg-[#FAF9F6] border border-[#D1CEC7] p-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
              >
                <option value="lbfgs">L-BFGS (Second-Order Gradient)</option>
                <option value="adam">Adam (Adaptive Moment Estimation)</option>
              </select>
            </div>

            {/* Sliders */}
            <div className="space-y-4 pt-1">
              {/* Style Weight */}
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-[12px] font-serif italic text-[#1A1A1A]">Style Weight (α)</label>
                  <span className="text-[10px] font-mono text-[#8C8984]">1e{Math.log10(params.styleWeight).toFixed(0)}</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="8"
                  step="0.5"
                  value={Math.log10(params.styleWeight)}
                  onChange={(e) => setParams({ ...params, styleWeight: Math.pow(10, Number(e.target.value)) })}
                  className="w-full accent-[#C4A484]"
                />
              </div>

              {/* Content Weight */}
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-[12px] font-serif italic text-[#1A1A1A]">Content Weight (β)</label>
                  <span className="text-[10px] font-mono text-[#8C8984]">{params.contentWeight}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="10"
                  step="0.1"
                  value={params.contentWeight}
                  onChange={(e) => setParams({ ...params, contentWeight: Number(e.target.value) })}
                  className="w-full accent-[#C4A484]"
                />
              </div>

              {/* Iterations */}
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-[12px] font-serif italic text-[#1A1A1A]">Training Steps</label>
                  <span className="text-[10px] font-mono text-[#8C8984]">{params.iterations} steps</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="300"
                  step="10"
                  value={params.iterations}
                  onChange={(e) => setParams({ ...params, iterations: Number(e.target.value) })}
                  className="w-full accent-[#C4A484]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Output Preview + Loss Analytics Chart */}
        <div className="lg:col-span-8 space-y-6">
          {/* Main Visualizer */}
          <div className="bg-white border border-[#D1CEC7] p-6 space-y-5">
            {/* Hidden Canvases */}
            <canvas ref={contentCanvasRef} className="hidden" />
            <canvas ref={styleCanvasRef} className="hidden" />

            <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-3">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-[#C4A484]" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#8C8984]">Synthesis Progress</span>
              </div>
              <span className="text-xs font-mono text-[#1A1A1A] bg-[#FAF9F6] px-3 py-1 border border-[#D1CEC7]">
                Step {currentIteration} / {params.iterations} ({Math.round((currentIteration / params.iterations) * 100)}%)
              </span>
            </div>

            {/* Viewport Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#E8E6E1] p-4 border border-[#D1CEC7]">
              {/* Content Card */}
              <div className="space-y-2 text-center">
                <span className="inline-block bg-white border border-[#D1CEC7] px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">Content</span>
                <div className="h-44 border border-[#D1CEC7] bg-white flex items-center justify-center p-1">
                  <img src={customContent || selectedContent.imageUrl} alt="Content" className="h-full object-cover" />
                </div>
              </div>

              {/* Style Card */}
              <div className="space-y-2 text-center">
                <span className="inline-block bg-white border border-[#D1CEC7] px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-[#1A1A1A]">Style</span>
                <div className="h-44 border border-[#D1CEC7] bg-white flex items-center justify-center p-1">
                  <img src={customStyle || selectedStyle.imageUrl} alt="Style" className="h-full object-cover" />
                </div>
              </div>

              {/* Synthesized Output */}
              <div className="space-y-2 text-center">
                <span className="inline-block bg-[#C4A484] text-white px-3 py-1 text-[10px] uppercase tracking-widest font-bold">Synthesized</span>
                <div className="h-44 border border-[#D1CEC7] bg-white flex items-center justify-center p-1">
                  <canvas ref={outputCanvasRef} className="h-full max-w-full object-contain" />
                </div>
              </div>
            </div>

            {/* Real-Time Loss Curves Chart */}
            {lossHistory.length > 0 && (
              <div className="bg-[#FAF9F6] p-5 border border-[#D1CEC7] space-y-3">
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-[#C4A484]" />
                  <span className="text-xs font-serif italic font-semibold text-[#1A1A1A]">Gatys VGG-19 Optimization Loss Curves</span>
                </div>

                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={lossHistory}>
                      <XAxis dataKey="iteration" stroke="#8C8984" fontSize={10} />
                      <YAxis stroke="#8C8984" fontSize={10} />
                      <Tooltip contentStyle={{ backgroundColor: '#FAF9F6', borderColor: '#D1CEC7', color: '#1A1A1A', fontSize: '11px' }} />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Line type="monotone" dataKey="styleLoss" name="Style Loss (Gram)" stroke="#C4A484" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="contentLoss" name="Content Loss" stroke="#1A1A1A" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="totalLoss" name="Total Loss" stroke="#8C8984" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
