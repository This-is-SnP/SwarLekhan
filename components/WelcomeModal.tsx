
import React from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { TanpuraIcon } from './Icons';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-gray-900 border border-white/10 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="bg-orange-950/40 p-8 text-white flex justify-between items-center border-b border-white/5 font-tiro">
          <div className="flex items-center gap-4">
            <div className="bg-orange-600 p-3 rounded-xl shadow-lg shadow-orange-600/20">
              <TanpuraIcon size={32} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">SwarLekhan</h2>
              <p className="text-orange-300 text-xs font-bold uppercase tracking-widest">Premium Notation Editor</p>
            </div>
          </div>
          <button onClick={onClose} className="hover:bg-white/10 p-2 rounded-full transition">
            <X size={24} />
          </button>
        </div>
        
        <div className="p-8 space-y-8">
          <p className="text-gray-300 leading-relaxed text-lg font-tiro">
            Professional Hindustani Classical notation at your fingertips. Follow the <strong className="text-orange-500">Bhatkhande system</strong> with manuscript-grade digital precision.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 border border-white/5 p-5 rounded-xl">
              <h3 className="font-black text-orange-500 text-xs uppercase tracking-widest mb-4">Command Center</h3>
              <ul className="text-sm space-y-3 text-gray-300">
                <li className="flex justify-between"><span>Grace Note (Kan)</span> <kbd className="bg-gray-800 px-1.5 rounded text-white text-[10px] border border-white/10">Ctrl+K</kbd></li>
                <li className="flex justify-between"><span>Slide (Meend)</span> <kbd className="bg-gray-800 px-1.5 rounded text-white text-[10px] border border-white/10">Ctrl+M</kbd></li>
                <li className="flex justify-between"><span>Group (Chand)</span> <kbd className="bg-gray-800 px-1.5 rounded text-white text-[10px] border border-white/10">Ctrl+G</kbd></li>
                <li className="flex justify-between"><span>Emphasis</span> <kbd className="bg-gray-800 px-1.5 rounded text-white text-[10px] border border-white/10">Ctrl+B</kbd></li>
              </ul>
            </div>
            <div className="bg-white/5 border border-white/5 p-5 rounded-xl">
              <h3 className="font-black text-orange-500 text-xs uppercase tracking-widest mb-4">Pro Tips</h3>
              <ul className="text-sm space-y-3 text-gray-300">
                <li className="flex gap-2">
                  <div className="h-4 w-4 rounded-full bg-orange-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Spacebar</strong> breaks out of active styles.</span>
                </li>
                <li className="flex gap-2">
                  <div className="h-4 w-4 rounded-full bg-orange-600 flex-shrink-0 mt-0.5" />
                  <span><strong>Backspace</strong> removes styling first.</span>
                </li>
                <li className="flex gap-2">
                  <div className="h-4 w-4 rounded-full bg-orange-600 flex-shrink-0 mt-0.5" />
                  <span><strong>PDF Export</strong> generates 2K high-res sheets.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <button 
              onClick={onClose}
              className="bg-orange-600 text-white px-10 py-4 rounded-xl font-black text-sm uppercase tracking-[0.2em] hover:bg-orange-700 transition transform hover:scale-105 shadow-2xl shadow-orange-600/20 active:scale-95"
            >
              Enter Studio
            </button>
          </div>
        </div>
        
        <div className="bg-black/40 p-5 text-center flex items-center justify-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest border-t border-white/5">
          <ShieldCheck size={14} className="text-orange-500" /> Secure Local Processing • No Data Leaves Your Browser
        </div>
      </div>
    </div>
  );
};

export default WelcomeModal;
