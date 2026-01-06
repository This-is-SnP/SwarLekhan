
import React, { useRef, useEffect, useCallback } from 'react';
import { PageOrientation } from '../types';

interface EditorProps {
  onApplyStyle: (style: string) => void;
  onInsertChar: (char: string) => void;
  onClear: () => void;
  orientation: PageOrientation;
  zoom: number;
}

const Editor: React.FC<EditorProps> = ({ onApplyStyle, onInsertChar, onClear, orientation, zoom }) => {
  const editorRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    const selection = window.getSelection();
    
    // --- Enhanced Backspace Logic ---
    if (e.key === 'Backspace') {
      if (selection && selection.rangeCount > 0 && selection.isCollapsed) {
        const range = selection.getRangeAt(0);
        const container = range.startContainer;
        
        if (range.startOffset === 0) {
          const prev = container.previousSibling || container.parentElement?.previousSibling;
          if (prev && prev.nodeType === Node.ELEMENT_NODE) {
            const el = prev as HTMLElement;
            if (el.classList.contains('chand') || el.classList.contains('meend')) {
              e.preventDefault();
              const fragment = document.createDocumentFragment();
              while (el.firstChild) {
                fragment.appendChild(el.firstChild);
              }
              const lastChild = fragment.lastChild;
              el.replaceWith(fragment);
              
              if (lastChild) {
                const newRange = document.createRange();
                newRange.setStartAfter(lastChild);
                newRange.collapse(true);
                selection.removeAllRanges();
                selection.addRange(newRange);
              }
              return;
            }
          }
        }

        const parent = container.parentElement;
        const isStyledSpan = parent && 
          ['komal', 'tivra', 'mandra', 'taar', 'chand', 'kan', 'meend'].some(cls => parent.classList.contains(cls));

        if (isStyledSpan && parent) {
          if (range.startOffset === container.textContent?.length && container.textContent?.length === 1) {
            e.preventDefault();
            const fragment = document.createDocumentFragment();
            while (parent.firstChild) {
              fragment.appendChild(parent.firstChild);
            }
            parent.replaceWith(fragment);
            document.execCommand('delete', false, undefined);
            return;
          }
        }
      }
    }

    if (e.key === ' ' && !e.ctrlKey) {
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        let container = range.startContainer;
        
        let current: HTMLElement | null = container.nodeType === Node.TEXT_NODE ? container.parentElement : container as HTMLElement;
        let outermostStyled: HTMLElement | null = null;
        
        while (current && current !== editorRef.current) {
          const hasStyle = ['komal', 'tivra', 'mandra', 'taar', 'chand', 'kan', 'meend'].some(cls => current!.classList.contains(cls));
          if (hasStyle) {
            outermostStyled = current;
          }
          current = current.parentElement;
        }

        if (outermostStyled) {
          e.preventDefault();
          const newRange = document.createRange();
          newRange.setStartAfter(outermostStyled);
          newRange.collapse(true);
          const spaceNode = document.createTextNode('\u00A0'); 
          newRange.insertNode(spaceNode);
          newRange.setStartAfter(spaceNode);
          newRange.collapse(true);
          selection.removeAllRanges();
          selection.addRange(newRange);
          document.execCommand('removeFormat', false, undefined);
          return;
        }
      }
    }

    if (e.ctrlKey) {
      const key = e.key.toLowerCase();
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        onApplyStyle('komal');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        onApplyStyle('tivra');
      } else if (e.key === '.') {
        e.preventDefault();
        onApplyStyle('mandra');
      } else if (e.key === "'") {
        e.preventDefault();
        onApplyStyle('taar');
      } else if (key === 'k') {
        e.preventDefault();
        onApplyStyle('kan');
      } else if (key === 'm') {
        e.preventDefault();
        onApplyStyle('meend');
      } else if (key === 'g') {
        e.preventDefault();
        onApplyStyle('chand');
      }
    }

    if (e.key === 'Escape') {
      e.preventDefault();
      onClear();
    }
  }, [onApplyStyle, onClear]);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();
  }, []);

  const maxWidthClass = orientation === 'landscape' ? 'max-w-6xl' : 'max-w-4xl';

  return (
    <div className="flex-1 overflow-auto px-4 pb-20 scrollbar-hide flex justify-center items-start pt-10">
      <div 
        className={`w-full ${maxWidthClass} bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl p-12 transition-all duration-300 hover:shadow-zinc-900/40 min-h-[1000px]`}
        style={{ 
          transform: `scale(${zoom / 100})`, 
          transformOrigin: 'top center',
          marginBottom: `${(zoom - 100) * 8}px` // Compensate for vertical displacement of scale
        }}
      >
        <div
          ref={editorRef}
          id="editor-canvas"
          contentEditable
          suppressContentEditableWarning
          className="notation-canvas text-2xl text-zinc-200 outline-none w-full"
          onKeyDown={handleKeyDown}
          spellCheck={false}
          aria-placeholder="Start typing notation (e.g. सा रे ग म)..."
        />
      </div>
    </div>
  );
};

export default Editor;
