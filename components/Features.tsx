
import React from 'react';

const FEATURE_LIST = [
  {
    title: "Suporte Ilimitado",
    desc: "Mais de 300 formatos de arquivos suportados, incluindo imagens, vídeos e áudio.",
    icon: "🚀"
  },
  {
    title: "Segurança Total",
    desc: "Seus arquivos são processados em servidores seguros e deletados após 2 horas.",
    icon: "🔒"
  },
  {
    title: "Fácil e Rápido",
    desc: "Interface intuitiva arrasta-e-solta para conversões em segundos.",
    icon: "⚡"
  }
];

export const Features: React.FC = () => {
  return (
    <div className="grid md:grid-cols-3 gap-8 mt-24">
      {FEATURE_LIST.map((f, i) => (
        <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
          <h4 className="text-xl font-bold text-slate-900 mb-2">{f.title}</h4>
          <p className="text-slate-500 leading-relaxed text-sm">{f.desc}</p>
        </div>
      ))}
    </div>
  );
};
