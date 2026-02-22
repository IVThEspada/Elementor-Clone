import React from 'react';
import { Palette, Plus, Check, Eye, MoreVertical } from 'lucide-react';

const themes = [
  { id: 1, name: 'Modern E-Commerce', author: 'CMS Team', version: '1.2.0', active: true, thumbnail: 'https://picsum.photos/seed/theme1/600/400' },
  { id: 2, name: 'Minimalist Blog', author: 'Design Studio', version: '1.0.5', active: false, thumbnail: 'https://picsum.photos/seed/theme2/600/400' },
  { id: 3, name: 'Dark Mode Pro', author: 'Theme Master', version: '2.1.0', active: false, thumbnail: 'https://picsum.photos/seed/theme3/600/400' },
];

export const ThemesList = () => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Temalar</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Yeni Tema Yükle
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {themes.map((theme) => (
          <div key={theme.id} className={`bg-white rounded-2xl border-2 overflow-hidden transition-all group ${
            theme.active ? 'border-blue-500 shadow-xl shadow-blue-100' : 'border-zinc-200 shadow-sm hover:border-zinc-300'
          }`}>
            <div className="aspect-[3/2] relative overflow-hidden">
              <img 
                src={theme.thumbnail} 
                alt={theme.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                <button className="px-4 py-2 bg-white text-zinc-900 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl">
                  Önizle
                </button>
                {!theme.active && (
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl">
                    Etkinleştir
                  </button>
                )}
              </div>
              {theme.active && (
                <div className="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-1 shadow-lg">
                  <Check className="w-3 h-3" /> Etkin
                </div>
              )}
            </div>
            <div className="p-6 flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-bold text-zinc-900">{theme.name}</h3>
                <p className="text-xs text-zinc-400">v{theme.version} • {theme.author}</p>
              </div>
              <button className="p-2 text-zinc-400 hover:text-zinc-600 rounded-lg">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
