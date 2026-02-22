import React from 'react';
import { 
  Globe, Layout, X, FileText, Calendar, Link as LinkIcon
} from 'lucide-react';
import { Page } from '../types';
import { cn } from '../lib/utils';

interface PageSettingsSidebarProps {
  page: Page;
  onUpdate: (updates: Partial<Page>) => void;
  onClose: () => void;
}

export const PageSettingsSidebar = ({ page, onUpdate, onClose }: PageSettingsSidebarProps) => {
  return (
    <aside className="w-80 bg-white border-l border-zinc-200 h-full overflow-y-auto p-6 space-y-8 shadow-xl">
      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
        <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Sayfa Ayarları</h3>
        <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-400">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Genel Ayarlar */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-zinc-900">
          <Layout className="w-4 h-4" />
          <h3 className="text-[10px] font-black uppercase tracking-widest">Genel</h3>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Sayfa Başlığı</label>
            <input 
              type="text" 
              value={page.title}
              onChange={(e) => onUpdate({ title: e.target.value })}
              className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Kısa İsim (Slug)</label>
            <div className="flex items-center gap-2 px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-xl">
              <LinkIcon className="w-3 h-3 text-zinc-400" />
              <input 
                type="text" 
                value={page.slug}
                onChange={(e) => onUpdate({ slug: e.target.value })}
                className="flex-1 bg-transparent text-sm outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Durum Ayarları */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-zinc-900">
          <Globe className="w-4 h-4" />
          <h3 className="text-[10px] font-black uppercase tracking-widest">Yayınla</h3>
        </div>
        <div className="space-y-3 bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">Durum:</span>
            <select 
              value={page.status}
              onChange={(e) => onUpdate({ status: e.target.value as any })}
              className="bg-transparent font-bold text-emerald-600 outline-none cursor-pointer"
            >
              <option value="published">Yayında</option>
              <option value="draft">Taslak</option>
            </select>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">Son Güncelleme:</span>
            <span className="font-bold text-zinc-900">{page.updatedAt}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
