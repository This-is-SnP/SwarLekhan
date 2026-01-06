
export interface ProjectMetadata {
  raag: string;
  compositionType: string;
  taal: string;
  bandishName: string;
}

export type Orientation = 'portrait' | 'landscape';

export interface EditorState {
  metadata: ProjectMetadata;
  content: string;
  orientation: Orientation;
  zoom: number;
}

export enum SwaraModifier {
  KOMAL = 'komal',
  TIVRA = 'tivra',
  MANDRA = 'mandra',
  TAAR = 'taar',
  KAN = 'kan',
  MEEND = 'meend',
  CHAND = 'chand'
}
