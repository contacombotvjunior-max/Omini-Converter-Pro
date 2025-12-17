
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="text-center space-y-4 mb-12 animate-in fade-in duration-700">
      <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
        Conversor de Arquivos <span className="text-red-600">Universal</span>
      </h1>
      <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
        Converta seus arquivos para qualquer formato instantaneamente. Mais de 300 formatos suportados. Gratuito, rápido e seguro.
      </p>
    </div>
  );
};
