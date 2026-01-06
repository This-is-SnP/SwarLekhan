import React from 'react';
import { X, Layout, Info, AlertTriangle, Monitor, Smartphone } from 'lucide-react';
import { PageOrientation } from '../types';

interface OrientationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentOrientation: PageOrientation;
  onSelect: (orientation: PageOrientation) => void;
  editorIsEmpty: boolean;
}

const OrientationModal: React.FC<OrientationModalProps> = ({ 
  isOpen, 
  onClose, 
  currentOrientation, 
  onSelect,
  editorIsEmpty
}) => {
  if (!isOpen) return null;

  const handleSelect = (orientation: PageOrientation) => {
    if (!editorIsEmpty && orientation !== currentOrientation) {
      return;
    }
    onSelect(orientation);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-lg shadow-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-zinc-800">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Layout size={22} className="text-blue-400" />
            Page Setup
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-xl transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-800 flex gap-4">
            <Info size={20} className="text-blue-400 shrink-0" />
            <p className="text-sm text-zinc-300 leading-relaxed">
              For compositions with dense notation (like <strong>Bada Khayal</strong>), use <strong>Landscape</strong>. For shorter ones (<strong>Chhota Khayal</strong>, <strong>Tarana</strong>), use <strong>Portrait</strong>.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => handleSelect('portrait')}
              disabled={!editorIsEmpty && currentOrientation !== 'portrait'}
              className={`flex flex-col items-center gap-4 p-6 rounded-2xl border-2 transition-all group ${
                currentOrientation === 'portrait' 
                  ? 'border-blue-600 bg-blue-600/10' 
                  : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/50'
              } ${!editorIsEmpty && currentOrientation !== 'portrait' ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <div className={`p-4 rounded-xl ${currentOrientation === 'portrait' ? 'bg-blue-600' : 'bg-zinc-800 group-hover:bg-zinc-700'}`}>
                <Smartphone size={32} className="text-white" />
              </div>
              <div className="text-center">
                <span className="block font-bold text-lg">Portrait</span>
                <span className="text-xs text-zinc-500">Standard A4 Vertical</span>
              </div>
            </button>

            <button
              onClick={() => handleSelect('landscape')}
              disabled={!editorIsEmpty && currentOrientation !== 'landscape'}
              className={`flex flex-col items-center gap-4 p-6 rounded-2xl border-2 transition-all group ${
                currentOrientation === 'landscape' 
                  ? 'border-blue-600 bg-blue-600/10' 
                  : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950/50'
              } ${!editorIsEmpty && currentOrientation !== 'landscape' ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <div className={`p-4 rounded-xl ${currentOrientation === 'landscape' ? 'bg-blue-600' : 'bg-zinc-800 group-hover:bg-zinc-700'}`}>
                <Monitor size={32} className="text-white" />
              </div>
              <div className="text-center">
                <span className="block font-bold text-lg">Landscape</span>
                <span className="text-xs text-zinc-500">Wide Format Horizontal</span>
              </div>
            </button>
          </div>

          {!editorIsEmpty && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex gap-3 items-center">
              <AlertTriangle size={18} className="text-red-500 shrink-0" />
              <p className="text-xs text-red-200/80 leading-relaxed font-medium">
                Please clear the notation editor before changing orientation.
              </p>
            </div>
          )}
          
          <p className="text-xs text-zinc-500 text-center italic">
            Orientation cannot be changed once notation has been written.
          </p>
        </div>

        <div className="p-6 bg-zinc-950/50 border-t border-zinc-800">
          <button 
            onClick={onClose}
            className="w-full py-4 bg-zinc-100 hover:bg-white text-black rounded-2xl font-bold transition-all shadow-xl shadow-black/20"
          >
            Close Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrientationModal;