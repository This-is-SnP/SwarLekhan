import React from 'react';
import { X } from 'lucide-react';
import { SHORTCUTS } from '../constants';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header - Fixed */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-800 bg-zinc-900/50">
          <h2 className="text-xl font-bold flex items-center gap-2">
            Shortcut Guide
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-xl transition-colors text-zinc-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>
        
        {/* Content - Scrollable */}
        <div className="p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent">
          <div className="space-y-4">
            {SHORTCUTS.map((s, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-zinc-800/50 pb-3 last:border-0">
                <div className="flex flex-col">
                  <span className="font-semibold text-zinc-200">{s.description}</span>
                  <span className="text-[11px] text-zinc-500 uppercase tracking-tight font-medium">{s.action}</span>
                </div>
                <kbd className="px-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-blue-400 font-mono shadow-inner">
                  {s.key}
                </kbd>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-4 bg-blue-500/5 rounded-xl border border-blue-500/20">
            <h3 className="text-[11px] font-bold mb-2 uppercase tracking-widest text-blue-400">Pro Tip</h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Use the <span className="text-zinc-200">Spacebar</span> after applying a style to jump back to normal typing. This "escapes" the current musical mark so you don't have to manually clear formatting for every syllable.
            </p>
          </div>
        </div>
        
        {/* Footer - Fixed */}
        <div className="p-4 bg-zinc-900 border-t border-zinc-800 text-right">
          <button 
            onClick={onClose}
            className="w-full sm:w-auto px-8 py-3 bg-zinc-100 hover:bg-white text-black rounded-xl font-bold transition-all shadow-lg shadow-black/20"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default HelpModal;