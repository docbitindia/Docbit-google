import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { Download, RotateCcw, CircleCheck as CheckCircle2, FileText, ArrowLeft, X, Share2, Clock } from 'lucide-react';
import { formatBytes } from '../../lib/utils';
import type { ProcessingResult } from '../../engine/types';

interface ResultPanelProps {
  open: boolean;
  results: ProcessingResult[];
  isDownloaded: boolean;
  onDownload: (result?: ProcessingResult) => void;
  onDownloadAll?: () => void;
  onShare?: (result: ProcessingResult) => void;
  onReset: () => void;
  onBack: () => void;
  elapsedMs?: number;
  title?: string;
}

import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Download, RotateCcw, CircleCheck as CheckCircle2, FileText, ArrowLeft, X, Share2, Clock, MoreVertical, FileArchive, Edit2 } from 'lucide-react';
import { formatBytes } from '../../lib/utils';
import type { ProcessingResult } from '../../engine/types';

interface ResultPanelProps {
  open: boolean;
  results: ProcessingResult[];
  isDownloaded: boolean;
  onDownload: (result: ProcessingResult) => void;
  onDownloadAll?: (zipFilename: string) => void;
  onShare?: (result: ProcessingResult) => void;
  onReset: () => void;
  onBack: () => void;
  elapsedMs?: number;
  title?: string;
}

export function ResultPanel({
  open,
  results,
  isDownloaded,
  onDownload,
  onDownloadAll,
  onShare,
  onReset,
  onBack,
  elapsedMs,
  title = 'Process Complete',
}: ResultPanelProps) {
  const [zipFilename, setZipFilename] = useState('download.zip');
  const [renaming, setRenaming] = useState<string | null>(null);
  const [tempName, setTempName] = useState('');

  if (!open || results.length === 0) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 h-[100dvh]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onBack}
        className="fixed inset-0 bg-neutral-950/80 backdrop-blur-sm h-[100dvh] w-full"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg bg-white dark:bg-neutral-900 rounded-[32px] overflow-hidden shadow-2xl border border-neutral-200 dark:border-neutral-800 z-10 max-h-[90dvh] flex flex-col"
      >
        <div className="p-6 overflow-y-auto space-y-6">
          <button
            onClick={onBack}
            className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-600 dark:hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col items-center text-center space-y-3 pt-2">
            <div className={
              isDownloaded
                ? 'w-16 h-16 rounded-2xl flex items-center justify-center bg-green-50 dark:bg-green-900/20 text-green-600'
                : 'w-16 h-16 rounded-2xl flex items-center justify-center bg-blue-50 dark:bg-blue-900/20 text-blue-600'
            }>
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight uppercase italic">
                {isDownloaded ? 'Downloaded' : title}
              </h2>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-neutral-500">Result Files</h3>
            {results.map((r, i) => (
              <div key={i} className="flex items-center gap-3 bg-neutral-50 dark:bg-neutral-800/50 p-3 rounded-2xl border border-neutral-100 dark:border-neutral-800">
                <div className="w-10 h-10 bg-white dark:bg-neutral-800 rounded-lg flex items-center justify-center border border-neutral-200 dark:border-neutral-700 shrink-0">
                  <FileText className="w-5 h-5 text-neutral-500" />
                </div>
                <div className="min-w-0 flex-1">
                  {renaming === r.filename ? (
                    <input
                      type="text"
                      value={tempName}
                      onChange={(e) => setTempName(e.target.value)}
                      onBlur={() => { r.filename = tempName; setRenaming(null); }}
                      className="w-full text-sm font-black bg-white dark:bg-neutral-900 border-2 border-blue-500 rounded p-1"
                      autoFocus
                    />
                  ) : (
                    <p className="font-black truncate text-sm uppercase italic">{r.filename}</p>
                  )}
                  <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">
                    {formatBytes(r.size)}
                  </p>
                </div>
                <button onClick={() => onDownload(r)} className="p-2 text-neutral-400 hover:text-blue-600">
                  <Download className="w-4 h-4" />
                </button>
                <button onClick={() => { setRenaming(r.filename); setTempName(r.filename); }} className="p-2 text-neutral-400 hover:text-neutral-600">
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {onDownloadAll && (
            <div className="bg-neutral-50 dark:bg-neutral-800/50 p-4 rounded-2xl border border-neutral-100 dark:border-neutral-800 space-y-3">
              <div className="flex items-center gap-3">
                <FileArchive className="w-6 h-6 text-neutral-500" />
                <input
                  type="text"
                  value={zipFilename}
                  onChange={(e) => setZipFilename(e.target.value)}
                  className="flex-1 text-sm font-black bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl p-3 uppercase italic"
                />
              </div>
              <button
                onClick={() => onDownloadAll(zipFilename)}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl text-xs uppercase tracking-widest"
              >
                Download All as ZIP
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onBack}
              className="py-3 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 font-black rounded-xl flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            <button
              onClick={onReset}
              className="py-3 border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-500 dark:text-neutral-400 font-black rounded-xl flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}

