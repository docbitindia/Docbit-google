import { FileText, ArrowUp, ArrowDown, Trash2, RotateCw, Loader2, GripVertical } from 'lucide-react';
import { motion } from 'motion/react';
import { cn, formatBytes } from '../../lib/utils';

export interface FileListItemProps {
  id: string;
  name: string;
  size: number;
  thumbnail?: string;
  rotation?: number;
  status?: 'ready' | 'processing';
  index: number;
  isFirst: boolean;
  isLast: boolean;
  onRotate?: (id: string) => void;
  onRemove: (id: string) => void;
  onMove: (id: string, direction: 'up' | 'down') => void;
  onPreview?: (id: string) => void;
}

export function FileListItem({
  id,
  name,
  size,
  thumbnail,
  rotation = 0,
  status = 'ready',
  index,
  isFirst,
  isLast,
  onRotate,
  onRemove,
  onMove,
  onPreview,
}: FileListItemProps) {
  const isProcessing = status === 'processing';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={cn(
        "group relative bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-3 flex items-center gap-4 transition-all hover:border-blue-500 hover:shadow-lg",
        isProcessing && "opacity-70 border-blue-200 dark:border-blue-900/50 bg-blue-50/10"
      )}
    >
      <div 
        onClick={() => !isProcessing && onPreview?.(id)}
        className={cn(
          "relative w-24 aspect-[1/1.414] bg-neutral-50 dark:bg-neutral-800 rounded-lg overflow-hidden border border-neutral-100 dark:border-neutral-800 flex-shrink-0 flex items-center justify-center",
          !isProcessing && onPreview && "cursor-zoom-in"
        )}
      >
        {isProcessing ? (
          <div className="absolute inset-0 flex items-center justify-center bg-blue-500/5 backdrop-blur-[1px]">
            <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
          </div>
        ) : thumbnail ? (
          <motion.img 
            src={thumbnail} 
            animate={{ 
              rotate: rotation,
              scale: rotation % 180 === 0 ? 1 : 0.707
            }}
            alt="Thumbnail" 
            className="w-full h-full object-contain pointer-events-none" 
          />
        ) : (
          <FileText className="w-8 h-8 text-neutral-300" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] font-black uppercase text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-1.5 py-0.5 rounded">#{index + 1}</span>
          <p className="text-sm font-bold truncate text-neutral-900 dark:text-neutral-100">{name}</p>
        </div>
        
        <div className="flex items-center gap-2">
           <div className="flex items-center bg-neutral-100 dark:bg-neutral-800 rounded-lg p-0.5">
             <button 
                disabled={isFirst || isProcessing}
                onClick={() => onMove(id, 'up')}
                className="p-1 text-neutral-400 hover:text-blue-600 disabled:opacity-30 transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button 
                disabled={isLast || isProcessing}
                onClick={() => onMove(id, 'down')}
                className="p-1 text-neutral-400 hover:text-blue-600 disabled:opacity-30 transition-colors"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
           </div>
           <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">{formatBytes(size)}</span>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {onRotate && (
          <button 
            disabled={isProcessing}
            onClick={() => onRotate(id)}
            className="w-9 h-9 flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 text-neutral-500 hover:text-blue-600 transition-all rounded-xl shadow-sm border border-neutral-200/50 dark:border-neutral-700/50 disabled:opacity-50"
            title="Rotate"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        )}
        <button 
          disabled={isProcessing}
          onClick={() => onRemove(id)}
          className="w-9 h-9 flex items-center justify-center bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-500 hover:text-white transition-all rounded-xl shadow-sm border border-red-200/50 dark:border-red-800/50 disabled:opacity-50"
          title="Remove"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
