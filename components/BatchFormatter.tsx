import React, { useState } from 'react';
import { X, Wand2, ArrowDown, ArrowUp, Dot, Waves, MoveUpRight } from 'lucide-react';

interface BatchFormatterProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (target: string, style: string) => void;
}

const BatchFormatter: React.FC<BatchFormatterProps> = ({ isOpen, onClose, onApply }) => {
  const [target, setTarget] = useState('');

  if (!isOpen) return null;

  const styles = [
    { id: 'komal', label: 'Komal', icon: <ArrowDown size={14} className="text-red-400" /> },
    { id: 'tivra', label: 'Tivra', icon: <ArrowUp size={14} className="text-green-400" /> },
    { id: 'mandra', label: 'Mandra', icon: <div className="h-2 w-2 rounded-full border border-zinc-400 border-b-white" /> },
    { id: 'taar', label: 'Taar', icon: <div className="h-2 w-2 rounded-full border border-zinc-400 border-t-white" /> },
    { id: 'meend', label: 'Meend', icon: <MoveUpRight size={14} className="text-orange-400" /> },
    { id: 'chand', label: 'Chand', icon: <Waves size={14} className="text-blue-400" /> },
  ];

  return (
    <div className="fixed top-24 right-8 z-50 w-72 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-4 overflow-hidden animate-in slide-in-from-right-8 fade-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold flex items-center gap-2 text-purple-400">
          <Wand2 size={16} />
          Batch Formatter
        </h3>
        <button onClick={onClose} className="p-1 hover:bg-zinc-800 rounded-md">
          <X size={16} className="text-zinc-500" />
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold mb-1 block">
            Target Swara / Letter
          </label>
          <input
            type="text"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="e.g. ग or m"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-200 outline-none focus:border-purple-500 transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 gap-2">
          {styles.map((s) => (
            <button
              key={s.id}
              disabled={!target}
              onClick={() => onApply(target, s.id)}
              className="flex items-center gap-3 px-3 py-2 bg-zinc-800 hover:bg-zinc-700 disabled:opacity-50 disabled:hover:bg-zinc-800 rounded-lg text-sm text-zinc-300 transition-colors group"
            >
              <div className="w-8 flex justify-center">{s.icon}</div>
              <span>Apply {s.label}</span>
            </button>
          ))}
        </div>

        <p className="text-[10px] text-zinc-600 leading-tight">
          Note: This will search your entire document and wrap every instance of "{target || '...'}" with the selected musical notation.
        </p>
      </div>
    </div>
  );
};

export default BatchFormatter;