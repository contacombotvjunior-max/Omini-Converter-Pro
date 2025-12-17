
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <h5 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Conversor</h5>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#" className="hover:text-red-600 transition-colors">Conversor de Vídeo</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Conversor de Áudio</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Conversor de Imagem</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Conversor de OCR</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Desenvolvedores</h5>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#" className="hover:text-red-600 transition-colors">API de Conversão</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Documentação</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-bold text-slate-900 uppercase text-xs tracking-widest">Empresa</h5>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="#" className="hover:text-red-600 transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Termos</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center text-white font-bold text-xs">C</div>
              <span className="font-bold text-slate-900">OmniConvert</span>
            </div>
            <p className="text-xs text-slate-400">© 2024 OmniConvert. Feito com tecnologia de ponta para usuários exigentes.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
