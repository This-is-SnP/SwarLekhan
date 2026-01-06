import React from 'react';
import { X, StickyNote } from 'lucide-react';

interface NotesSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  notes: string;
  setNotes: (v: string) => void;
}

const NotesSidebar: React.FC<NotesSidebarProps> = ({ isOpen, onClose, notes, setNotes }) => {
  return (
    <div 
      className={`fixed right-0 top-0 h-full w-80 bg-zinc-900 border-l border-zinc-800 shadow-2xl z-[55] transition-transform duration-300 ease-in-out no-print ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-950/50">
          <h3 className="flex items-center gap-2 font-bold text-zinc-200">
            <StickyNote size={18} className="text-blue-400" />
            Composition Notes
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-zinc-800 rounded-lg transition-colors">
            <X size={20} className="text-zinc-500" />
          </button>
        </div>
        
        <div className="flex-1 p-4">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Write meanings, translations, or extra instructions here..."
            className="w-full h-full bg-transparent text-zinc-300 text-sm leading-relaxed resize-none outline-none placeholder:text-zinc-700"
          />
        </div>
        
        <div className="p-4 bg-zinc-950/30 text-[10px] text-zinc-600 border-t border-zinc-800">
          These notes are saved with your composition and will help you remember the emotional context or meaning of the Bandish.
        </div>
      </div>
    </div>
  );
};

export default NotesSidebar;