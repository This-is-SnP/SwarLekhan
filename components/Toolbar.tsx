
import React from 'react';
import { 
  ArrowDown, ArrowUp, Eraser, FileDown, Info, Music, Bold, Italic, 
  Underline, Palette, Waves, Wand2, CornerLeftUp, MoveUpRight, Notebook, 
  Layout, FilePlus, FolderOpen, Save, ZoomIn, ZoomOut, Search
} from 'lucide-react';
import { SPECIAL_CHARS } from '../constants';

interface ToolbarProps {
  onApplyStyle: (style: string) => void;
  onInsertChar: (char: string) => void;
  onClear: () => void;
  onExport: () => void;
  onOpenHelp: () => void;
  onToggleBatch: () => void;
  onToggleNotes: () => void;
  onOpenOrientation: () => void;
  onNew: () => void;
  onSave: () => void;
  onOpen: () => void;
  onOpenInfo: () => void;
  zoom: number;
  onZoomChange: (val: number) => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ 
  onApplyStyle, onInsertChar, onClear, onExport, onOpenHelp, onToggleBatch, 
  onToggleNotes, onOpenOrientation, onNew, onSave, onOpen, onOpenInfo, 
  zoom, onZoomChange 
}) => {
  const applyStandardStyle = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
  };

  const colors = [
    { name: 'Default', value: '#f4f4f5' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Green', value: '#22c55e' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Gold', value: '#eab308' },
  ];

  const Divider = () => <div className="w-px h-8 bg-zinc-800 mx-1 self-center opacity-50" />;

  return (
    <div className="sticky top-[72px] z-[70] mx-auto max-w-fit px-4 mb-6 no-print">
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl p-1.5 flex flex-wrap items-center gap-1.5">
        
        {/* Group A: File */}
        <div className="flex items-center gap-1 px-1">
          <ToolbarButton onClick={onNew} icon={<FilePlus size={18} />} label="New" variant="ghost" />
          <ToolbarButton onClick={onOpen} icon={<FolderOpen size={18} />} label="Open" variant="ghost" />
          <ToolbarButton onClick={onSave} icon={<Save size={18} />} label="Save" variant="ghost" />
          <ToolbarButton onClick={onExport} icon={<FileDown size={18} className="text-blue-400" />} label="Export PDF" variant="ghost" />
          <ToolbarButton onClick={onOpenInfo} icon={<Info size={18} className="text-zinc-500" />} label="App Info" variant="ghost" />
        </div>

        <Divider />

        {/* Group B: Page & Zoom */}
        <div className="flex items-center gap-2 px-2">
          <ToolbarButton onClick={onOpenOrientation} icon={<Layout size={18} className="text-indigo-400" />} label="Layout" variant="ghost" />
          <div className="flex items-center gap-2 bg-zinc-900/50 rounded-lg px-2 py-1">
            <ZoomOut size={14} className="text-zinc-500" />
            <input 
              type="range" 
              min="50" max="150" step="5" 
              value={zoom} 
              onChange={(e) => onZoomChange(parseInt(e.target.value))}
              className="w-20 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <ZoomIn size={14} className="text-zinc-500" />
            <span className="text-[10px] font-mono text-zinc-500 min-w-[30px]">{zoom}%</span>
          </div>
        </div>

        <Divider />

        {/* Group C: Text Formatting */}
        <div className="flex items-center gap-1 px-1">
          <ToolbarButton onClick={() => applyStandardStyle('bold')} icon={<Bold size={16} />} label="Bold" variant="ghost" />
          <ToolbarButton onClick={() => applyStandardStyle('italic')} icon={<Italic size={16} />} label="Italic" variant="ghost" />
          <ToolbarButton onClick={() => applyStandardStyle('underline')} icon={<Underline size={16} />} label="Underline" variant="ghost" />
          <div className="relative group/color flex items-center px-2 py-2 hover:bg-zinc-800 rounded-lg cursor-pointer transition-colors">
            <Palette size={16} className="text-zinc-400" />
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 p-2 bg-zinc-950 border border-zinc-800 rounded-xl shadow-2xl opacity-0 invisible group-hover/color:opacity-100 group-hover/color:visible transition-all flex gap-2 z-50">
              {colors.map(c => (
                <button 
                  key={c.value}
                  className="w-6 h-6 rounded-full border border-zinc-700 transition-transform hover:scale-125"
                  style={{ backgroundColor: c.value }}
                  onClick={() => applyStandardStyle('foreColor', c.value)}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>

        <Divider />

        {/* Group D: Swara Marks */}
        <div className="flex items-center gap-1 px-1">
          <ToolbarButton onClick={() => onApplyStyle('komal')} icon={<ArrowDown size={18} className="text-red-400" />} label="Komal" shortcut="Ctrl+↓" />
          <ToolbarButton onClick={() => onApplyStyle('tivra')} icon={<ArrowUp size={18} className="text-green-400" />} label="Tivra" shortcut="Ctrl+↑" />
          <ToolbarButton onClick={() => onApplyStyle('mandra')} icon={<div className="h-4 w-4 rounded-full border-2 border-zinc-600 border-b-zinc-100" />} label="Mandra" shortcut="Ctrl+." />
          <ToolbarButton onClick={() => onApplyStyle('taar')} icon={<div className="h-4 w-4 rounded-full border-2 border-zinc-600 border-t-zinc-100" />} label="Taar" shortcut="Ctrl+'" />
        </div>

        <Divider />

        {/* Group E: Special Effects */}
        <div className="flex items-center gap-1 px-1">
          <ToolbarButton 
            onClick={() => onApplyStyle('kan')} 
            icon={<CornerLeftUp size={18} className="text-yellow-400" />} 
            label="Kan" 
            shortcut="Ctrl+K" 
            title="Important: Apply other styles (Komal/Tivra) before converting to a Kan note."
          />
          <ToolbarButton onClick={() => onApplyStyle('meend')} icon={<MoveUpRight size={18} className="text-orange-400" />} label="Meend" shortcut="Ctrl+M" />
          <ToolbarButton onClick={() => onApplyStyle('chand')} icon={<Waves size={18} className="text-blue-400" />} label="Chand" shortcut="Ctrl+G" />
        </div>

        <Divider />

        {/* Group F: Symbols */}
        <div className="flex items-center gap-1 px-1">
          {SPECIAL_CHARS.map(sc => (
            <button
              key={sc.char}
              onClick={() => onInsertChar(sc.char)}
              className="w-9 h-9 flex items-center justify-center font-bold text-base hover:bg-zinc-800 rounded-lg transition-colors text-zinc-300"
              title={sc.label}
            >
              {sc.char}
            </button>
          ))}
        </div>

        <Divider />

        {/* Group G: Utils */}
        <div className="flex items-center gap-1 px-1">
          <ToolbarButton onClick={onToggleNotes} icon={<Notebook size={17} className="text-zinc-400" />} label="Notes" variant="ghost" />
          <ToolbarButton onClick={onToggleBatch} icon={<Wand2 size={17} className="text-purple-400" />} label="Batch" variant="ghost" />
          <ToolbarButton onClick={onClear} icon={<Eraser size={17} className="text-zinc-400" />} label="Reset" variant="ghost" />
          <ToolbarButton onClick={onOpenHelp} icon={<Search size={17} className="text-zinc-400" />} label="Help" variant="ghost" />
        </div>

      </div>
    </div>
  );
};

interface ToolbarButtonProps {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  shortcut?: string;
  variant?: 'ghost' | 'default';
  title?: string;
}

const ToolbarButton: React.FC<ToolbarButtonProps> = ({ onClick, icon, label, shortcut, variant = 'default', title }) => (
  <button
    onClick={onClick}
    title={title}
    className={`group relative flex items-center justify-center w-10 h-10 rounded-lg transition-all ${
      variant === 'ghost' ? 'hover:bg-zinc-800' : 'bg-zinc-900 hover:bg-zinc-800 border border-zinc-800'
    }`}
  >
    {icon}
    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 px-2 py-1 bg-black border border-zinc-800 rounded text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-[60] shadow-xl">
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">{label}</span>
          {shortcut && <span className="text-zinc-500 font-mono">{shortcut}</span>}
        </div>
        {title && <span className="text-[9px] text-zinc-400 mt-1 max-w-[150px] whitespace-normal text-center leading-tight">{title}</span>}
      </div>
    </div>
  </button>
);

export default Toolbar;
