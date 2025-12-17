
export type ConversionStatus = 'pending' | 'converting' | 'completed' | 'error';

export interface FileData {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  targetFormat: string;
  status: ConversionStatus;
  progress: number;
  resultUrl?: string;
}

export type FileCategory = 'image' | 'document' | 'audio' | 'video' | 'archive';

export interface FormatOption {
  ext: string;
  label: string;
  category: FileCategory;
}

export const FORMAT_OPTIONS: FormatOption[] = [
  { ext: 'png', label: 'PNG', category: 'image' },
  { ext: 'jpg', label: 'JPG', category: 'image' },
  { ext: 'webp', label: 'WEBP', category: 'image' },
  { ext: 'pdf', label: 'PDF', category: 'document' },
  { ext: 'docx', label: 'DOCX', category: 'document' },
  { ext: 'txt', label: 'TXT', category: 'document' },
  { ext: 'mp3', label: 'MP3', category: 'audio' },
  { ext: 'wav', label: 'WAV', category: 'audio' },
  { ext: 'mp4', label: 'MP4', category: 'video' },
  { ext: 'zip', label: 'ZIP', category: 'archive' },
];
