import React from 'react';
import { X, Music, CheckCircle2 } from 'lucide-react';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const points = [
    "Build notations using the professional Bhatkhande System.",
    "Use the Toolbar or Shortcuts (Ctrl+K for Kan, Ctrl+M for Meend).",
    "Important: Set Page Orientation (Portrait/Landscape) before writing notation.",
    "Tip: Apply Swara styles (Komal/Tivra) before converting to Kan (Grace Note).",
    "Save your work as .sls files to edit later or export as high-quality PDF."
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-zinc-900 border border-zinc-800 rounded-[32px] w-full max-w-xl shadow-2xl overflow-hidden flex flex-col">
        <div className="p-8 pb-4 text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20">
            <Music className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome to SwarLipi Studio</h2>
          <p className="text-zinc-400 text-sm">Professional Hindustani Classical Music Notation Editor</p>
        </div>

        <div className="p-8 space-y-4">
          {points.map((point, i) => (
            <div key={i} className="flex gap-4 items-start">
              <CheckCircle2 size={20} className="text-blue-500 shrink-0 mt-0.5" />
              <p className="text-zinc-300 text-sm leading-relaxed">{point}</p>
            </div>
          ))}
        </div>

        <div className="p-8 pt-4">
          <button 
            onClick={onClose}
            className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98]"
          >
            Start Creating
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;