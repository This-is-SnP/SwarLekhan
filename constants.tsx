
import React from 'react';
import { 
  ArrowDown, 
  ArrowUp, 
  Circle, 
  Dot, 
  Eraser, 
  FileDown, 
  Info, 
  Music, 
  Type,
  ChevronDown,
  Hash
} from 'lucide-react';

export const SHORTCUTS = [
  { key: 'Ctrl + Down', description: 'Komal (Flat)', action: 'Double underline' },
  { key: 'Ctrl + Up', description: 'Tivra (Sharp)', action: 'Vertical line above' },
  { key: 'Ctrl + .', description: 'Mandra (Low Octave)', action: 'Dot below' },
  { key: 'Ctrl + \'', description: 'Taar (High Octave)', action: 'Dot above' },
  { key: 'Ctrl + K', description: 'Kan (Grace Note)', action: 'Small superscript swara' },
  { key: 'Ctrl + M', description: 'Meend (Slide)', action: 'Arc over notes' },
  { key: 'Ctrl + G', description: 'Chand (Group)', action: 'Arc under notes' },
  { key: 'Esc', description: 'Clear Formatting', action: 'Reset to plain text' },
];

export const SPECIAL_CHARS = [
  { char: 'X', label: 'Sam (Start)' },
  { char: '0', label: 'Khali (Empty)' },
  { char: '|', label: 'Vibhag (Division)' },
  { char: 'ऽ', label: 'Avagraha (Extension)' },
];
