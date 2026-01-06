import React, { useState, useCallback, useEffect } from 'react';
import { Music } from 'lucide-react';
import Toolbar from './components/Toolbar';
import Editor from './components/Editor';
import HelpModal from './components/HelpModal';
import BatchFormatter from './components/BatchFormatter';
import MetadataHeader from './components/MetadataHeader';
import NotesSidebar from './components/NotesSidebar';
import OrientationModal from './components/OrientationModal';
import WelcomeModal from './components/WelcomeModal';
import { PageOrientation } from './types';

const App: React.FC = () => {
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isBatchOpen, setIsBatchOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isOrientationOpen, setIsOrientationOpen] = useState(false);
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(false);
  const [orientation, setOrientation] = useState<PageOrientation>('portrait');
  const [zoom, setZoom] = useState(100);

  // Metadata State
  const [raag, setRaag] = useState('');
  const [comp, setComp] = useState('');
  const [taal, setTaal] = useState('');
  const [bandishName, setBandishName] = useState('');
  const [notes, setNotes] = useState('');

  // Load session from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('swarlipi_session');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setRaag(data.raag || '');
        setComp(data.comp || '');
        setTaal(data.taal || '');
        setBandishName(data.bandishName || '');
        setNotes(data.notes || '');
        if (data.orientation) setOrientation(data.orientation);
        if (data.content) {
          const editor = document.getElementById('editor-canvas');
          if (editor) editor.innerHTML = data.content;
        }
      } catch (e) {
        console.error("Failed to load session", e);
      }
    } else {
      setIsWelcomeOpen(true);
    }
  }, []);

  // Auto-save content to local storage
  useEffect(() => {
    const interval = setInterval(() => {
      const editor = document.getElementById('editor-canvas');
      const content = editor ? editor.innerHTML : '';
      localStorage.setItem('swarlipi_session', JSON.stringify({ 
        raag, comp, taal, bandishName, notes, orientation, content 
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, [raag, comp, taal, bandishName, notes, orientation]);

  const applyMusicalStyle = useCallback((style: string) => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || (selection.isCollapsed && style !== 'plain')) return;

    const range = selection.getRangeAt(0);
    
    if (style === 'plain') {
      document.execCommand('removeFormat', false, undefined);
      return;
    }

    const parent = range.commonAncestorContainer.nodeType === Node.TEXT_NODE 
      ? range.commonAncestorContainer.parentElement 
      : range.commonAncestorContainer as HTMLElement;

    if (parent && parent.classList.contains(style) && parent.id !== 'editor-canvas') {
      const fragment = document.createDocumentFragment();
      while (parent.firstChild) {
        fragment.appendChild(parent.firstChild);
      }
      parent.replaceWith(fragment);
      return;
    }

    const getOutermostStyledAncestor = (node: Node) => {
      let el = node.nodeType === Node.TEXT_NODE ? node.parentElement : node as HTMLElement;
      let outermost: HTMLElement | null = null;
      while (el && el.id !== 'editor-canvas' && el.tagName === 'SPAN' && (
        el.classList.contains('komal') || el.classList.contains('tivra') ||
        el.classList.contains('mandra') || el.classList.contains('taar') ||
        el.classList.contains('chand') || el.classList.contains('kan') ||
        el.classList.contains('meend')
      )) {
        outermost = el;
        el = el.parentElement!;
      }
      return outermost;
    };

    const startStyled = getOutermostStyledAncestor(range.startContainer);
    if (startStyled) range.setStartBefore(startStyled);

    const endStyled = getOutermostStyledAncestor(range.endContainer);
    if (endStyled) range.setEndAfter(endStyled);

    const span = document.createElement('span');
    span.className = style;
    
    try {
      const content = range.extractContents();
      span.appendChild(content);
      range.insertNode(span);
      
      const newRange = document.createRange();
      newRange.selectNodeContents(span);
      selection.removeAllRanges();
      selection.addRange(newRange);
    } catch (e) {
      console.warn("Could not wrap selection: ", e);
    }
  }, []);

  const insertCharacter = useCallback((char: string) => {
    const editor = document.getElementById('editor-canvas');
    if (!editor) return;
    document.execCommand('insertText', false, char);
  }, []);

  const clearAllFormatting = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) return;

    if (selection.isCollapsed) {
      document.execCommand('removeFormat', false, undefined);
      return;
    }

    const range = selection.getRangeAt(0);
    const content = range.extractContents();
    const plainText = content.textContent || '';
    range.insertNode(document.createTextNode(plainText));
  }, []);

  const batchApplyStyle = useCallback((target: string, style: string) => {
    const editor = document.getElementById('editor-canvas');
    if (!editor || !target) return;

    const walk = document.createTreeWalker(editor, NodeFilter.SHOW_TEXT, null);
    const textNodes: Text[] = [];
    let n;
    while(n = walk.nextNode()) {
      if (!(n.parentElement as HTMLElement)?.closest('.kan')) {
        textNodes.push(n as Text);
      }
    }

    textNodes.reverse().forEach(textNode => {
      const content = textNode.textContent || '';
      if (!content.includes(target)) return;
      const parent = textNode.parentNode;
      if (!parent) return;
      const parts = content.split(target);
      const fragment = document.createDocumentFragment();
      parts.forEach((part, i) => {
        if (part) fragment.appendChild(document.createTextNode(part));
        if (i < parts.length - 1) {
          const span = document.createElement('span');
          span.className = style;
          span.textContent = target;
          fragment.appendChild(span);
        }
      });
      parent.replaceChild(fragment, textNode);
    });
  }, []);

  const handleExport = useCallback(() => {
    const element = document.getElementById('editor-canvas');
    if (!element) return;
    const filename = bandishName ? `${bandishName.trim().replace(/\s+/g, '_')}.pdf` : 'Untitled-Bandish.pdf';
    const opt = {
      margin: [15, 15, 15, 15],
      filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
      jsPDF: { unit: 'mm', format: 'a4', orientation }
    };

    const clone = document.createElement('div');
    clone.style.padding = '40px';
    clone.style.color = '#000000';
    clone.style.backgroundColor = '#ffffff';
    clone.style.fontFamily = 'serif';

    const metaClone = document.createElement('div');
    metaClone.style.textAlign = 'center';
    metaClone.style.marginBottom = '30px';
    metaClone.innerHTML = `
      <h1 style="font-size: 28pt; margin-bottom: 5px; font-weight: bold;">${raag || ''}</h1>
      <p style="font-size: 14pt; font-style: italic; color: #444; font-weight: bold;">${comp || ''}</p>
      <p style="font-size: 12pt; color: #666; font-weight: bold;">${taal || ''}</p>
      <p style="font-size: 16pt; margin-top: 10px; font-weight: bold;">${bandishName || ''}</p>
      <hr style="width: 100px; margin: 20px auto; border: none; border-top: 2px solid #eee;" />
    `;
    clone.appendChild(metaClone);

    const editorClone = element.cloneNode(true) as HTMLElement;
    editorClone.style.border = 'none';
    editorClone.style.boxShadow = 'none';
    editorClone.style.color = '#000000';
    editorClone.style.transform = 'none'; // Ensure no zoom scaling in PDF
    clone.appendChild(editorClone);

    if (notes) {
      const notesClone = document.createElement('div');
      notesClone.style.marginTop = '40px';
      notesClone.style.padding = '20px';
      notesClone.style.backgroundColor = '#f9f9f9';
      notesClone.style.fontSize = '10pt';
      notesClone.style.whiteSpace = 'pre-wrap';
      notesClone.innerHTML = `<strong>Notes:</strong><br/>${notes}`;
      clone.appendChild(notesClone);
    }
    
    window.html2pdf().set(opt).from(clone).save();
  }, [raag, comp, taal, bandishName, notes, orientation]);

  const handleNew = () => {
    if (window.confirm("Start a new composition? Any unsaved changes will be lost.")) {
      setRaag(''); setComp(''); setTaal(''); setBandishName(''); setNotes('');
      const editor = document.getElementById('editor-canvas');
      if (editor) editor.innerHTML = '';
      localStorage.removeItem('swarlipi_session');
    }
  };

  const handleSave = () => {
    const editor = document.getElementById('editor-canvas');
    const content = editor ? editor.innerHTML : '';
    const payload = { raag, comp, taal, bandishName, notes, orientation, content };
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = bandishName ? `${bandishName.trim()}.sls` : 'Untitled-Bandish.sls';
    link.click();
  };

  const handleOpen = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.sls';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (re) => {
        try {
          const data = JSON.parse(re.target?.result as string);
          setRaag(data.raag || ''); setComp(data.comp || ''); setTaal(data.taal || '');
          setBandishName(data.bandishName || ''); setNotes(data.notes || '');
          setOrientation(data.orientation || 'portrait');
          const editor = document.getElementById('editor-canvas');
          if (editor) editor.innerHTML = data.content || '';
        } catch (err) { alert("Invalid SwarLipi file."); }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-blue-500/30 overflow-x-hidden">
      <header className="px-6 py-4 flex items-center justify-between border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-[80] no-print">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Music className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">SwarLipi Studio</h1>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">Notation Workspace</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex flex-col text-right">
            <span className="text-xs text-zinc-400 font-medium truncate max-w-[200px]">{bandishName || 'Untitled Composition'}</span>
            <span className="text-[10px] text-zinc-600 uppercase tracking-wider">Cloud Sync Disabled</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center overflow-hidden">
            <img src="https://picsum.photos/seed/musician/40/40" alt="Avatar" />
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col pt-6 relative">
        <Toolbar 
          onApplyStyle={applyMusicalStyle} onInsertChar={insertCharacter} onClear={clearAllFormatting}
          onExport={handleExport} onOpenHelp={() => setIsHelpOpen(true)} onToggleBatch={() => setIsBatchOpen(!isBatchOpen)}
          onToggleNotes={() => setIsNotesOpen(!isNotesOpen)} onOpenOrientation={() => setIsOrientationOpen(true)}
          onNew={handleNew} onSave={handleSave} onOpen={handleOpen} onOpenInfo={() => setIsWelcomeOpen(true)}
          zoom={zoom} onZoomChange={setZoom}
        />
        
        <BatchFormatter isOpen={isBatchOpen} onClose={() => setIsBatchOpen(false)} onApply={batchApplyStyle} />
        <NotesSidebar isOpen={isNotesOpen} onClose={() => setIsNotesOpen(false)} notes={notes} setNotes={setNotes} />
        <OrientationModal 
          isOpen={isOrientationOpen} onClose={() => setIsOrientationOpen(false)} 
          currentOrientation={orientation} onSelect={setOrientation} editorIsEmpty={raag === '' && bandishName === ''} 
        />
        
        <div className={`flex-1 transition-all duration-300 ${isNotesOpen ? 'mr-80' : 'mr-0'}`}>
          <MetadataHeader 
            raag={raag} setRaag={setRaag} comp={comp} setComp={setComp} 
            taal={taal} setTaal={setTaal} bandishName={bandishName} setBandishName={setBandishName}
          />
          <Editor 
            onApplyStyle={applyMusicalStyle} onInsertChar={insertCharacter} 
            onClear={clearAllFormatting} orientation={orientation} zoom={zoom}
          />
        </div>
      </main>

      <footer className="px-6 py-2 border-t border-zinc-900 bg-zinc-950 flex items-center justify-between text-[11px] text-zinc-500 no-print">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Active Session</span>
          <span className="text-zinc-700">|</span>
          <span>Bhatkhande Notation Tool v1.7.0</span>
        </div>
        <div className="flex items-center gap-2">
          <span>SwarLipi Studio &copy; 2024</span>
        </div>
      </footer>

      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
      <WelcomeModal isOpen={isWelcomeOpen} onClose={() => setIsWelcomeOpen(false)} />
    </div>
  );
};

export default App;