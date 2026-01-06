
import React, { forwardRef, useEffect } from 'react';
import { SwaraModifier } from '../types';

interface EditorProps {
  onContentChange: () => void;
  applyModifier: (mod: SwaraModifier) => void;
  applyFormatting: (cmd: string) => void;
}

const Editor = forwardRef<HTMLDivElement, EditorProps>(({ onContentChange, applyModifier, applyFormatting }, ref) => {
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Shortcuts
      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'k':
            e.preventDefault();
            applyModifier(SwaraModifier.KAN);
            break;
          case 'm':
            e.preventDefault();
            applyModifier(SwaraModifier.MEEND);
            break;
          case 'g':
            e.preventDefault();
            applyModifier(SwaraModifier.CHAND);
            break;
          case 'b':
            // Handled by browser but good to track
            break;
        }
      }

      // Smart Typing logic
      if (e.key === ' ') {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          let container = range.startContainer;
          
          // If we are inside a styled span, force cursor outside it on space
          let parent = container.parentElement;
          while (parent && parent.tagName === 'SPAN' && parent.classList.length > 0) {
            // Found a styled span
            const afterSpan = document.createTextNode('\u00A0'); // Non-breaking space
            parent.after(afterSpan);
            
            const newRange = document.createRange();
            newRange.setStartAfter(afterSpan);
            newRange.collapse(true);
            selection.removeAllRanges();
            selection.addRange(newRange);
            e.preventDefault();
            break;
          }
        }
      }

      // Backspace logic: remove style first, then letter
      if (e.key === 'Backspace') {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0 && selection.isCollapsed) {
          const range = selection.getRangeAt(0);
          const container = range.startContainer;
          const parent = container.parentElement;

          if (parent && parent.tagName === 'SPAN' && parent.classList.length > 0) {
            // Check if we are at the very start of the content of this span
            if (range.startOffset === 0 && container.nodeType === Node.TEXT_NODE) {
              // Soft unwrap
              const text = parent.innerText;
              const textNode = document.createTextNode(text);
              parent.replaceWith(textNode);
              e.preventDefault();
            }
          }
        }
      }
    };

    const element = (ref as React.MutableRefObject<HTMLDivElement>).current;
    if (element) {
      element.addEventListener('keydown', handleKeyDown);
      return () => element.removeEventListener('keydown', handleKeyDown);
    }
  }, [applyModifier, applyFormatting, ref]);

  return (
    <div
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      className="swara-editor p-4 min-h-[600px] text-xl"
      placeholder="Start typing your notation here... Use Ctrl+K for Kan, Ctrl+M for Meend, Ctrl+G for Chand."
      onInput={onContentChange}
    />
  );
});

Editor.displayName = 'Editor';

export default Editor;
