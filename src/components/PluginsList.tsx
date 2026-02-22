import React, { useState } from 'react';
import { 
  Puzzle, Plus, Settings, Trash2, ShieldCheck, 
  Database, Globe, Zap, Languages, FileText,
  Search, Filter
} from 'lucide-react';
import { cn } from '../lib/utils';

const INITIAL_PLUGINS = [
  { id: 1, name: 'Antispam Koruması', description: 'Yorum ve form gönderimlerindeki spamları otomatik olarak engeller.', version: '2.1.0', active: true, icon: ShieldCheck, color: 'emerald' },
  { id: 2, name: 'Yedek Alma', description: 'Web sitenizin veritabanını ve dosyalarını günlük olarak yedekler.', version: '1.5.4', active: true, icon: Database, color: 'blue' },
  { id: 3, name: 'Google Site Kit', description: 'Google Search Console, Analytics ve AdSense verilerini dashboarda getirir.', version: '1.12.0', active: false, icon: Globe, color: 'amber' },
  { id: 4, name: 'Cache Optimizer', description: 'Sayfa yükleme hızlarını önbellekleme teknolojisi ile optimize eder.', version: '4.0.2', active: true, icon: Zap, color: 'purple' },
  { id: 5, name: 'Çeviri (WPML)', description: 'Web sitenizi birden fazla dilde yayınlamanıza olanak tanır.', version: '3.2.1', active: false, icon: Languages, color: 'indigo' },
  { id: 6, name: 'Website llms.txt', description: 'Yapay zeka botları için llms.txt dosyasını otomatik oluşturur ve yönetir.', version: '1.0.0', active: true, icon: FileText, color: 'rose' },
];

export const PluginsList = ({ 
  plugins, 
  onToggle 
}: { 
  plugins: any[], 
  onToggle: (id: number) => void 
}) => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Eklentiler</h2>
          <p className="text-sm text-zinc-500">Web sitenizin özelliklerini eklentilerle genişletin.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Yeni Eklenti Yükle
        </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Eklentilerde ara..." 
            className="w-full pl-10 pr-4 py-2 bg-zinc-50 border-transparent rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-zinc-50 text-zinc-600 rounded-xl text-sm font-bold hover:bg-zinc-100 transition-colors">
          <Filter className="w-4 h-4" />
          Filtrele
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {plugins.map((plugin) => (
          <div 
            key={plugin.id} 
            className={cn(
              "bg-white p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between group",
              plugin.active ? "border-blue-500/20 shadow-lg shadow-blue-500/5" : "border-zinc-200 opacity-75 grayscale-[0.5]"
            )}
          >
            <div className="flex items-start gap-4">
              <div className={cn(
                "p-4 rounded-2xl shrink-0 transition-colors",
                plugin.active ? `bg-${plugin.color}-50 text-${plugin.color}-600` : "bg-zinc-100 text-zinc-400"
              )}>
                <plugin.icon className="w-8 h-8" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-zinc-900">{plugin.name}</h3>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">v{plugin.version}</span>
                </div>
                <p className="text-sm text-zinc-500 leading-relaxed">{plugin.description}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 mt-6 border-t border-zinc-50">
              <div className="flex items-center gap-3">
                <button className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                  <Settings className="w-4 h-4" />
                </button>
                <button className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className={cn(
                  "text-[10px] font-black uppercase tracking-widest transition-colors",
                  plugin.active ? "text-emerald-600" : "text-zinc-400"
                )}>
                  {plugin.active ? 'Etkin' : 'Pasif'}
                </span>
                <button 
                  onClick={() => onToggle(plugin.id)}
                  className={cn(
                    "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none",
                    plugin.active ? "bg-blue-600" : "bg-zinc-200"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                      plugin.active ? "translate-x-6" : "translate-x-1"
                    )}
                  />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
