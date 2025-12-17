
import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 max-w-5xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            C
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Omni<span className="text-red-600">Convert</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-red-600 transition-colors">Converter</a>
          <a href="#" className="hover:text-red-600 transition-colors">Preços</a>
          <a href="#" className="hover:text-red-600 transition-colors">API</a>
          <a href="#" className="hover:text-red-600 transition-colors">Ajuda</a>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="text-sm font-semibold text-slate-700 hover:text-slate-900">Entrar</button>
          <button className="bg-slate-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-slate-800 transition-all">
            Criar Conta
          </button>
        </div>
      </div>
    </nav>
  );
};
