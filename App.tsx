
import React, { useState, useRef } from 'react';
import { 
  Info,
  X,
  Layout
} from 'lucide-react';
import { ProjectMetadata, Orientation, EditorState, SwaraModifier } from './types';
import Toolbar from './components/Toolbar';
import Editor from './components/Editor';
import WelcomeModal from './components/WelcomeModal';
import { exportToPDF } from './services/exportService';
import { TanpuraIcon, PaisleyIcon } from './components/Icons';

const OrientationModal: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  onSelect: (o: Orientation) => void;
  isLocked: boolean;
}> = ({ isOpen, onClose, onSelect, isLocked }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-gray-900 border border-white/10 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h3 className="text-xl font-tiro text-orange-400">Page Orientation</h3>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition"><X size={20} /></button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-gray-300 text-sm leading-relaxed">
            For dense notation (Bada Khayal), use <strong className="text-white">Landscape</strong>. 
            For shorter compositions, use <strong className="text-white">Portrait</strong>.
          </p>
          {isLocked && (
            <div className="bg-orange-950/30 border border-orange-500/20 p-3 rounded-lg flex gap-3 items-start">
              <Info size={18} className="text-orange-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-orange-200 font-bold">
                Orientation cannot be changed once notation has been written to ensure formatting integrity.
              </p>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <button 
              disabled={isLocked}
              onClick={() => { onSelect('portrait'); onClose(); }}
              className={`flex-1 flex flex-col items-center gap-2 p-4 border rounded-xl transition ${isLocked ? 'opacity-30 cursor-not-allowed border-white/5' : 'border-white/10 hover:border-orange-500/50 hover:bg-white/5'}`}
            >
              <Layout size={24} className="text-gray-400" />
              <span className="text-xs font-bold uppercase tracking-widest">Portrait</span>
            </button>
            <button 
              disabled={isLocked}
              onClick={() => { onSelect('landscape'); onClose(); }}
              className={`flex-1 flex flex-col items-center gap-2 p-4 border rounded-xl transition ${isLocked ? 'opacity-30 cursor-not-allowed border-white/5' : 'border-white/10 hover:border-orange-500/50 hover:bg-white/5'}`}
            >
              <Layout size={24} className="text-gray-400 rotate-90" />
              <span className="text-xs font-bold uppercase tracking-widest">Landscape</span>
            </button>
          </div>
        </div>
        {!isLocked && (
          <div className="bg-black/20 p-4 text-center">
            <button onClick={onClose} className="text-xs font-bold text-gray-500 uppercase tracking-widest hover:text-gray-300">Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [showOrientationModal, setShowOrientationModal] = useState(false);
  const [metadata, setMetadata] = useState<ProjectMetadata>({
    raag: '',
    compositionType: '',
    taal: '',
    bandishName: ''
  });
  const [orientation, setOrientation] = useState<Orientation>('portrait');
  const [zoom, setZoom] = useState(100);
  const [isLocked, setIsLocked] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  const handleSave = () => {
    const content = editorRef.current?.innerHTML || '';
    const state: EditorState = { metadata, content, orientation, zoom };
    const blob = new Blob([JSON.stringify(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${metadata.bandishName || 'Untitled_Bandish'}.swarlipi`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const state: EditorState = JSON.parse(event.target?.result as string);
        setMetadata(state.metadata);
        setOrientation(state.orientation);
        setZoom(state.zoom);
        if (editorRef.current) {
          editorRef.current.innerHTML = state.content;
        }
        setIsLocked(state.content.length > 0);
      } catch (err) {
        alert("Failed to load project file.");
      }
    };
    reader.readAsText(file);
  };

  const handleExportPDF = async () => {
    if (!editorRef.current) return;
    await exportToPDF(metadata.bandishName || 'Untitled_Bandish');
  };

  const applyModifier = (modifier: SwaraModifier) => {
    if (!editorRef.current) return;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    const range = selection.getRangeAt(0);
    if (range.collapsed) return;
    const span = document.createElement('span');
    span.classList.add(modifier);
    if (modifier === SwaraModifier.KAN) {
      span.title = "Tip: Apply Komal/Tivra before making it a Kan.";
    }
    try {
      range.surroundContents(span);
    } catch (e) {
      const fragment = range.extractContents();
      span.appendChild(fragment);
      range.insertNode(span);
    }
    setIsLocked(true);
  };

  const applyFormatting = (cmd: string, val: string | undefined = undefined) => {
    document.execCommand(cmd, false, val);
    setIsLocked(true);
  };

  const insertSymbol = (symbol: string) => {
    if (!editorRef.current) return;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;
    const range = selection.getRangeAt(0);
    const textNode = document.createTextNode(` ${symbol} `);
    range.insertNode(textNode);
    range.setStartAfter(textNode);
    range.collapse(true);
    selection.removeAllRanges();
    selection.addRange(range);
    setIsLocked(true);
  };

  const batchFormat = () => {
    const target = prompt("Enter character to format (e.g. 'm'):");
    if (!target) return;
    const style = prompt("Enter style class (komal, tivra, mandra, taar):");
    if (!style || !['komal', 'tivra', 'mandra', 'taar'].includes(style)) {
      alert("Invalid style. Use: komal, tivra, mandra, or taar");
      return;
    }

    if (editorRef.current) {
      const walker = document.createTreeWalker(editorRef.current, NodeFilter.SHOW_TEXT);
      let node;
      const nodesToProcess: Text[] = [];
      while (node = walker.nextNode()) {
        const parent = node.parentElement;
        if (parent && !parent.classList.contains('kan')) {
          nodesToProcess.push(node as Text);
        }
      }

      nodesToProcess.forEach(textNode => {
        const val = textNode.nodeValue || '';
        if (val.includes(target)) {
          const parts = val.split(target);
          const fragment = document.createDocumentFragment();
          parts.forEach((p, i) => {
            fragment.appendChild(document.createTextNode(p));
            if (i < parts.length - 1) {
              const span = document.createElement('span');
              span.className = style;
              span.textContent = target;
              fragment.appendChild(span);
            }
          });
          textNode.replaceWith(fragment);
        }
      });
      setIsLocked(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-950 text-gray-100">
      {/* Top Bar */}
      <header className="bg-gray-900/80 backdrop-blur-md border-b border-white/5 text-white p-4 shadow-xl flex justify-between items-center z-50 sticky top-0 no-print">
        <h1 className="text-2xl font-tiro tracking-wider flex items-center gap-3">
          <TanpuraIcon size={40} className="text-orange-500" />
          SWAR <span className="font-light text-orange-200">LEKHAN</span>
        </h1>
        <div className="flex gap-2">
          <button onClick={() => setShowWelcome(true)} className="p-2 hover:bg-orange-500/10 rounded-full transition text-orange-200" title="Info">
            <Info size={20} />
          </button>
        </div>
      </header>

      {/* Toolbar */}
      <div className="sticky top-[73px] z-40 bg-gray-900 border-b border-white/5 shadow-2xl no-print">
        <Toolbar 
          onSave={handleSave} 
          onLoad={handleLoad} 
          onExport={handleExportPDF}
          orientation={orientation}
          onOpenOrientationModal={() => setShowOrientationModal(true)}
          zoom={zoom}
          setZoom={setZoom}
          isLocked={isLocked}
          applyModifier={applyModifier}
          applyFormatting={applyFormatting}
          insertSymbol={insertSymbol}
          onBatchFormat={batchFormat}
        />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 bg-gray-950 p-4 md:p-12 overflow-auto flex justify-center">
        <div 
          className={`bg-gray-900 border border-white/5 shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-500 editor-container w-full ${
            orientation === 'portrait' ? 'max-w-3xl' : 'max-w-6xl'
          }`}
          style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
        >
          {/* Metadata Section */}
          <div className="metadata-section p-8 md:p-12 pb-6 border-b border-white/5 flex flex-col items-center space-y-8">
            <div className="w-full max-w-lg space-y-6 text-center font-tiro">
              <div className="flex flex-col items-center group">
                <label className="text-[10px] font-black text-orange-600/60 uppercase tracking-[0.2em] mb-2 transition-colors group-focus-within:text-orange-500">Raag</label>
                <input 
                  type="text" 
                  value={metadata.raag}
                  onChange={(e) => setMetadata({...metadata, raag: e.target.value})}
                  placeholder="e.g. Yaman"
                  className="font-bold text-2xl text-center border-b-2 border-orange-500/20 focus:border-orange-500 bg-transparent outline-none pb-1 placeholder:text-gray-800 transition-all w-full"
                />
              </div>
              <div className="flex flex-col items-center group">
                <label className="text-[10px] font-black text-orange-600/60 uppercase tracking-[0.2em] mb-2 transition-colors group-focus-within:text-orange-500">Composition Type</label>
                <input 
                  type="text" 
                  value={metadata.compositionType}
                  onChange={(e) => setMetadata({...metadata, compositionType: e.target.value})}
                  placeholder="e.g. Bada Khayal"
                  className="font-bold text-xl text-center border-b-2 border-orange-500/20 focus:border-orange-500 bg-transparent outline-none pb-1 placeholder:text-gray-800 transition-all w-full"
                />
              </div>
              <div className="flex flex-col items-center group">
                <label className="text-[10px] font-black text-orange-600/60 uppercase tracking-[0.2em] mb-2 transition-colors group-focus-within:text-orange-500">Taal / Tempo</label>
                <input 
                  type="text" 
                  value={metadata.taal}
                  onChange={(e) => setMetadata({...metadata, taal: e.target.value})}
                  placeholder="e.g. Teentaal"
                  className="font-bold text-xl text-center border-b-2 border-orange-500/20 focus:border-orange-500 bg-transparent outline-none pb-1 placeholder:text-gray-800 transition-all w-full"
                />
              </div>
              <div className="flex flex-col items-center group">
                <label className="text-[10px] font-black text-orange-600/60 uppercase tracking-[0.2em] mb-2 transition-colors group-focus-within:text-orange-500">Bandish Name / Mukhda</label>
                <input 
                  type="text" 
                  value={metadata.bandishName}
                  onChange={(e) => setMetadata({...metadata, bandishName: e.target.value})}
                  placeholder="e.g. Eri Aali Piya Bin"
                  className="font-black text-3xl text-center border-b-4 border-orange-500/40 focus:border-orange-500 bg-transparent outline-none pb-2 placeholder:text-gray-800 transition-all w-full"
                />
              </div>
            </div>
          </div>

          {/* Editor Canvas with decorative border and Paisleys */}
          <div className="p-8 md:p-12 pt-10">
            <div className="editor-canvas-container rounded-lg">
              <PaisleyIcon className="paisley-corner paisley-tl" />
              <PaisleyIcon className="paisley-corner paisley-tr" />
              <Editor 
                ref={editorRef} 
                onContentChange={() => setIsLocked(true)}
                applyModifier={applyModifier}
                applyFormatting={applyFormatting}
              />
            </div>
          </div>
        </div>
      </main>

      <WelcomeModal isOpen={showWelcome} onClose={() => setShowWelcome(false)} />
      <OrientationModal 
        isOpen={showOrientationModal} 
        onClose={() => setShowOrientationModal(false)} 
        onSelect={setOrientation}
        isLocked={isLocked}
      />
    </div>
  );
};

export default App;
