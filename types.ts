
export type NotationStyle = 'komal' | 'tivra' | 'mandra' | 'taar' | 'chand' | 'plain';
export type PageOrientation = 'portrait' | 'landscape';

export interface Shortcut {
  key: string;
  description: string;
  action: string;
}

declare global {
  interface Window {
    html2pdf: any;
  }
}