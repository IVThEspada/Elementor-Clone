import React from 'react';
import { Globe, Search, Type, AlignLeft, Hash, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface EditorSEOSettingsProps {
  item: {
    seo?: {
      title: string;
      description: string;
      keywords: string;
    };
  };
  onUpdate: (updates: any) => void;
  onClose: () => void;
}

export const EditorSEOSettings = ({ item, onUpdate, onClose }: EditorSEOSettingsProps) => {
  const seo = item.seo || { title: '', description: '', keywords: '' };

  const handleChange = (field: string, value: string) => {
    onUpdate({
      seo: {
        ...seo,
        [field]: value
      }
    });
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="p-6 border-b border-zinc-100 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-blue-600" />
          <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">SEO Ayarları</h3>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-400 transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Google Preview */}
        <div className="space-y-3">
          <h4 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Google Önizleme</h4>
          <div className="bg-white border border-zinc-200 rounded-2xl p-5 space-y-1.5 shadow-sm">
            <div className="text-[12px] text-zinc-500 truncate">https://siteniz.com/sayfa-adresi</div>
            <div className="text-[18px] text-blue-700 font-medium truncate hover:underline cursor-pointer">
              {seo.title || 'Sayfa Başlığı Buraya Gelecek'}
            </div>
            <div className="text-[13px] text-zinc-600 line-clamp-2 leading-relaxed">
              {seo.description || 'Sayfa açıklaması burada görünecek. Arama sonuçlarında kullanıcıları etkileyecek bir açıklama yazın.'}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <Type className="w-3 h-3" />
              SEO Başlığı
            </label>
            <input 
              type="text" 
              value={seo.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder="Arama motoru başlığı..."
              className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
            />
            <p className="text-[10px] text-zinc-400 px-1">Önerilen: 50-60 karakter</p>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <AlignLeft className="w-3 h-3" />
              Meta Açıklama
            </label>
            <textarea 
              value={seo.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Sayfa içeriğini özetleyen açıklama..."
              className="w-full h-32 px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none leading-relaxed"
            />
            <p className="text-[10px] text-zinc-400 px-1">Önerilen: 150-160 karakter</p>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1 flex items-center gap-2">
              <Hash className="w-3 h-3" />
              Anahtar Kelimeler
            </label>
            <input 
              type="text" 
              value={seo.keywords}
              onChange={(e) => handleChange('keywords', e.target.value)}
              placeholder="etiket1, etiket2, etiket3..."
              className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
            />
            <p className="text-[10px] text-zinc-400 px-1">Virgül ile ayırarak yazın.</p>
          </div>
        </div>

        {/* SEO Score Mockup */}
        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-emerald-500 border-t-transparent flex items-center justify-center text-emerald-700 font-black text-sm">
            85
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-emerald-900">SEO Puanı: Çok İyi</p>
            <p className="text-[10px] text-emerald-600 font-medium">Sayfanız arama motorları için optimize edilmiş görünüyor.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
