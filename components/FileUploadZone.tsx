
import React, { useState, useRef } from 'react';

interface Props {
  onFilesAdded: (files: File[]) => void;
}

export const FileUploadZone: React.FC<Props> = ({ onFilesAdded }) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      onFilesAdded(Array.from(e.dataTransfer.files));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesAdded(Array.from(e.target.files));
    }
  };

  return (
    <div 
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative group border-2 border-dashed rounded-3xl p-12 md:p-24 text-center transition-all duration-300
        ${isDragging ? 'border-red-500 bg-red-50/50 scale-102' : 'border-slate-200 bg-white hover:border-red-400 hover:shadow-xl'}
      `}
    >
      <input 
        type="file" 
        multiple 
        ref={inputRef}
        onChange={handleChange}
        className="hidden" 
      />
      
      <div className="flex flex-col items-center gap-6">
        <div className="w-20 h-20 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-slate-800">Selecione os Arquivos</h3>
          <p className="text-slate-500">Arraste e solte seus arquivos aqui ou clique no botão</p>
        </div>

        <button 
          onClick={() => inputRef.current?.click()}
          className="bg-red-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-red-700 transition-all shadow-md active:scale-95"
        >
          Selecionar Arquivos
        </button>

        <div className="flex items-center gap-6 mt-4">
          <div className="flex flex-col items-center gap-1 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
              <img src="https://www.gstatic.com/images/branding/product/1x/drive_2020q4_48dp.png" className="w-5 h-5" alt="Drive" />
            </div>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
              <img src="https://www.gstatic.com/images/branding/product/1x/dropbox_48dp.png" className="w-5 h-5" alt="Dropbox" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
