/**
 * Python Codebase & Project File Explorer Component
 * Enables viewing, copying, and downloading the full Flask & PyTorch backend files.
 * Developer: Shama S D , AI engineer, iPEC Solutions Private Limited
 */

import React, { useState } from 'react';
import { PYTHON_CODEBASE } from '../data/pythonCodebase';
import { Code2, Copy, Check, Download, FileText, FolderGit2 } from 'lucide-react';

export const CodeExplorer: React.FC = () => {
  const [activeFileIndex, setActiveFileIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);

  const activeFile = PYTHON_CODEBASE[activeFileIndex];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activeFile.name;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
      {/* Header */}
      <div className="bg-white border border-[#D1CEC7] p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#8C8984] text-[10px] font-bold uppercase tracking-[0.2em] mb-1">
            <Code2 className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Modular PyTorch & Flask Backend Architecture</span>
          </div>
          <h2 className="text-2xl font-serif italic font-semibold text-[#1A1A1A]">Python Flask & PyTorch Codebase</h2>
          <p className="text-xs text-[#8C8984] mt-1 max-w-2xl">
            Inspect, copy, and export the modular Python codebase implementing CNN Autoencoders, VGG-19 Neural Style Transfer, OpenCV processing, and Flask REST endpoints.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopyCode}
            className="flex items-center gap-2 px-4 py-3 bg-white border border-[#D1CEC7] text-[#1A1A1A] text-[11px] uppercase tracking-widest font-bold transition hover:bg-[#FAF9F6]"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5 text-[#C4A484]" />}
            <span>{copied ? 'Copied Code' : 'Copy Code'}</span>
          </button>

          <button
            onClick={handleDownloadFile}
            className="flex items-center gap-2 px-5 py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-widest font-bold transition hover:bg-[#333333]"
          >
            <Download className="w-3.5 h-3.5 text-[#C4A484]" />
            <span>Download {activeFile.name}</span>
          </button>
        </div>
      </div>

      {/* Main Code Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* File Tree List */}
        <div className="lg:col-span-4 bg-white border border-[#D1CEC7] p-5 space-y-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C8984] pb-2 border-b border-[#F0EFEA]">
            <FolderGit2 className="w-3.5 h-3.5 text-[#1A1A1A]" />
            <span>Project File Directory</span>
          </div>

          <div className="space-y-1.5">
            {PYTHON_CODEBASE.map((file, idx) => (
              <button
                key={file.path}
                onClick={() => setActiveFileIndex(idx)}
                className={`w-full p-3 text-left transition flex items-center gap-2.5 ${
                  activeFileIndex === idx
                    ? 'bg-[#1A1A1A] text-white'
                    : 'bg-[#FAF9F6] border border-[#D1CEC7] text-[#1A1A1A] hover:bg-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-[#C4A484] shrink-0" />
                <div className="truncate">
                  <p className="text-xs font-mono font-semibold">{file.name}</p>
                  <p className="text-[10px] font-serif italic opacity-70 truncate">{file.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Code Reader Viewport */}
        <div className="lg:col-span-8 bg-white border border-[#D1CEC7] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#F0EFEA] pb-3">
            <span className="text-xs font-mono text-[#1A1A1A] font-bold">{activeFile.path}</span>
            <span className="text-[10px] font-mono text-[#8C8984] bg-[#FAF9F6] px-2 py-0.5 border border-[#D1CEC7]">
              Language: {activeFile.language.toUpperCase()}
            </span>
          </div>

          <div className="bg-[#FAF9F6] p-5 border border-[#D1CEC7] max-h-[520px] overflow-y-auto">
            <pre className="text-xs font-mono text-[#1A1A1A] leading-relaxed whitespace-pre-wrap select-all">
              {activeFile.content}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
