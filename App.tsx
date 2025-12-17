
import React, { useState, useCallback, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FileUploadZone } from './components/FileUploadZone';
import { FileList } from './components/FileList';
import { Footer } from './components/Footer';
import { Features } from './components/Features';
import { FileData, ConversionStatus } from './types';
import { GoogleGenAI } from "@google/genai";

const App: React.FC = () => {
  const [files, setFiles] = useState<FileData[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  
  const handleFilesAdded = useCallback((newFiles: File[]) => {
    const formattedFiles: FileData[] = newFiles.map(f => ({
      id: Math.random().toString(36).substr(2, 9),
      file: f,
      name: f.name,
      size: f.size,
      type: f.type,
      targetFormat: '',
      status: 'pending',
      progress: 0
    }));
    setFiles(prev => [...prev, ...formattedFiles]);
  }, []);

  const updateFileFormat = (id: string, format: string) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, targetFormat: format } : f));
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  const startConversion = async () => {
    if (files.length === 0) return;
    
    const unselected = files.filter(f => !f.targetFormat);
    if (unselected.length > 0) {
      alert('Por favor, selecione o formato de destino para todos os arquivos.');
      return;
    }

    setIsConverting(true);

    // Simulate batch conversion
    for (const f of files) {
      if (f.status === 'completed') continue;

      setFiles(prev => prev.map(item => 
        item.id === f.id ? { ...item, status: 'converting' as ConversionStatus } : item
      ));

      // Simulated progress
      for (let i = 0; i <= 100; i += 10) {
        await new Promise(r => setTimeout(r, 150));
        setFiles(prev => prev.map(item => 
          item.id === f.id ? { ...item, progress: i } : item
        ));
      }

      setFiles(prev => prev.map(item => 
        item.id === f.id ? { 
          ...item, 
          status: 'completed' as ConversionStatus, 
          resultUrl: 'https://picsum.photos/200' // Mock download
        } : item
      ));
    }
    
    setIsConverting(false);
  };

  const resetAll = () => {
    setFiles([]);
    setIsConverting(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-12 max-w-5xl">
        {files.length === 0 ? (
          <>
            <Hero />
            <FileUploadZone onFilesAdded={handleFilesAdded} />
            <Features />
          </>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-slate-800">Seus Arquivos</h2>
              <button 
                onClick={resetAll}
                className="text-sm text-slate-500 hover:text-red-500 transition-colors"
              >
                Limpar tudo
              </button>
            </div>
            
            <FileList 
              files={files} 
              onUpdateFormat={updateFileFormat} 
              onRemove={removeFile} 
              isConverting={isConverting}
            />
            
            <div className="flex justify-center pt-8 sticky bottom-8">
              <button
                onClick={startConversion}
                disabled={isConverting || files.length === 0}
                className={`
                  px-12 py-4 rounded-xl font-semibold text-lg shadow-2xl transition-all
                  ${isConverting || files.length === 0 
                    ? 'bg-slate-300 cursor-not-allowed' 
                    : 'bg-red-600 hover:bg-red-700 text-white transform hover:scale-105'}
                `}
              >
                {isConverting ? 'Convertendo...' : 'Converter Agora'}
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
