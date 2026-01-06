
import React from 'react';
import { 
  Save, 
  FolderOpen, 
  FileDown, 
  Bold, 
  Italic, 
  Underline, 
  Layout,
  Highlighter,
  Palette,
  ArrowDown,
  ArrowUp,
  CircleDot,
  Zap,
  MoveHorizontal,
  BoxSelect
} from 'lucide-react';
import { Orientation, SwaraModifier } from '../types';

interface ToolbarProps {
  onSave: () => void;
  onLoad: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onExport: () => void;
  orientation: Orientation;
  onOpenOrientationModal: () => void;
  zoom: number;
  setZoom: (z: number) => void;
  isLocked: boolean;
  applyModifier: (mod: SwaraModifier) => void;
  applyFormatting: (cmd: string, val?: string) => void;
  insertSymbol: (symbol: string) => void;
  onBatchFormat: () => void;
}

const ToolbarGroup: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="flex flex-col items-center border-r border-white/5 px-4 py-1 last:border-r-0">
    <div className="flex gap-1.5 mb-1.5">{children}</div>
    <span className="text-[9px] uppercase font-black text-gray-500 tracking-widest">{title}</span>
  </div>
);

const ToolbarButton: React.FC<{ onClick?: () => void; title: string; children: React.ReactNode; className?: string }> = ({ onClick, title, children, className }) => (
  <button 
    onClick={onClick} 
    title={title}
    className={`p-2 hover:bg-orange-500/10 rounded-lg transition-all flex flex-col items-center justify-center text-gray-300 hover:text-orange-400 active:scale-90 ${className}`}
  >
    {children}
  </button>
);

const Toolbar: React.FC<ToolbarProps> = ({ 
  onSave, onLoad, onExport, orientation, onOpenOrientationModal, zoom, setZoom, isLocked, applyModifier, applyFormatting, insertSymbol, onBatchFormat 
}) => {
  return (
    <div className="flex flex-wrap items-center justify-center bg-gray-900 text-gray-300 p-2 overflow-x-auto">
      <ToolbarGroup title="Project">
        <ToolbarButton onClick={onSave} title="Save File"><Save size={18} /></ToolbarButton>
        <label className="p-2 hover:bg-orange-500/10 rounded-lg cursor-pointer text-gray-300 hover:text-orange-400 transition-all active:scale-90" title="Open Project">
          <FolderOpen size={18} />
          <input type="file" className="hidden" accept=".swarlipi" onChange={onLoad} />
        </label>
        <ToolbarButton onClick={onExport} title="Export PDF"><FileDown size={18} /></ToolbarButton>
      </ToolbarGroup>

      <ToolbarGroup title="Layout">
        <ToolbarButton 
          onClick={onOpenOrientationModal} 
          title="Change Page Orientation"
        >
          <Layout size={18} className={orientation === 'landscape' ? 'rotate-90 text-orange-500' : ''} />
        </ToolbarButton>
        <div className="flex items-center gap-2 mx-2">
          <input 
            type="range" 
            min="50" 
            max="150" 
            value={zoom} 
            onChange={(e) => setZoom(parseInt(e.target.value))} 
            className="w-16 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
          <span className="text-[10px] font-mono w-8 text-orange-500">{zoom}%</span>
        </div>
      </ToolbarGroup>

      <ToolbarGroup title="Style">
        <ToolbarButton onClick={() => applyFormatting('bold')} title="Bold"><Bold size={18} /></ToolbarButton>
        <ToolbarButton onClick={() => applyFormatting('italic')} title="Italic"><Italic size={18} /></ToolbarButton>
        <ToolbarButton onClick={() => applyFormatting('underline')} title="Underline"><Underline size={18} /></ToolbarButton>
        <ToolbarButton onClick={() => {
          const color = prompt("Color hex (e.g. #f97316):", "#ffffff");
          if (color) applyFormatting('foreColor', color);
        }} title="Color"><Palette size={18} /></ToolbarButton>
      </ToolbarGroup>

      <ToolbarGroup title="Modifiers">
        <ToolbarButton onClick={() => applyModifier(SwaraModifier.KOMAL)} title="Komal (Lower)"><ArrowDown size={18} /></ToolbarButton>
        <ToolbarButton onClick={() => applyModifier(SwaraModifier.TIVRA)} title="Tivra (Higher)"><ArrowUp size={18} /></ToolbarButton>
        <ToolbarButton onClick={() => applyModifier(SwaraModifier.MANDRA)} title="Mandra (Low Octave)"><CircleDot size={18} className="rotate-180" /></ToolbarButton>
        <ToolbarButton onClick={() => applyModifier(SwaraModifier.TAAR)} title="Taar (High Octave)"><CircleDot size={18} /></ToolbarButton>
      </ToolbarGroup>

      <ToolbarGroup title="Music Tools">
        <ToolbarButton 
          onClick={() => applyModifier(SwaraModifier.KAN)} 
          title="Important: Apply other styles (Komal/Tivra) before converting to a Kan note."
        >
          <Zap size={18} className="text-orange-400" />
        </ToolbarButton>
        <ToolbarButton onClick={() => applyModifier(SwaraModifier.MEEND)} title="Meend (Slide)"><MoveHorizontal size={18} className="text-orange-400" /></ToolbarButton>
        <ToolbarButton onClick={() => applyModifier(SwaraModifier.CHAND)} title="Chand (Group)"><BoxSelect size={18} className="text-orange-400" /></ToolbarButton>
        <ToolbarButton onClick={onBatchFormat} title="Batch Style"><Highlighter size={18} /></ToolbarButton>
      </ToolbarGroup>

      <ToolbarGroup title="Symbols">
        <button onClick={() => insertSymbol('|')} className="px-3 py-1 hover:bg-orange-500/10 rounded font-black text-white hover:text-orange-400 transition-colors" title="Vibhag">|</button>
        <button onClick={() => insertSymbol('S')} className="px-3 py-1 hover:bg-orange-500/10 rounded font-serif italic text-orange-200" title="Avagraha">S</button>
        <button onClick={() => insertSymbol('X')} className="px-3 py-1 hover:bg-orange-500/10 rounded font-black text-red-500" title="Sam">X</button>
        <button onClick={() => insertSymbol('0')} className="px-3 py-1 hover:bg-orange-500/10 rounded font-black text-blue-400" title="Khali">0</button>
      </ToolbarGroup>
    </div>
  );
};

export default Toolbar;
