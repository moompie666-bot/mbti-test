import { motion } from 'framer-motion';

interface ProgressBarProps {
  current: number;
  total: number;
  showTime?: boolean;
  elapsedTime?: number;
}

export function ProgressBar({ current, total, showTime = false, elapsedTime = 0 }: ProgressBarProps) {
  const progress = Math.round((current / total) * 100);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2">
          <span className="text-primary-700 dark:text-primary-300 font-medium">
            第 {current} 题
          </span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-500 dark:text-gray-400">共 {total} 题</span>
        </div>
        {showTime && (
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth="2" />
              <path strokeWidth="2" d="M12 6v6l4 2" />
            </svg>
            <span>{formatTime(elapsedTime)}</span>
          </div>
        )}
      </div>

      <div className="relative h-3 bg-primary-100 dark:bg-primary-800/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-primary-500 to-primary-400"
        />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 4px, rgba(255,255,255,0.1) 4px, rgba(255,255,255,0.1) 8px)',
          }}
        />
      </div>

      <div className="flex justify-between text-xs text-gray-400">
        <span>{progress}% 完成</span>
        <span>{total - current} 题剩余</span>
      </div>
    </div>
  );
}
