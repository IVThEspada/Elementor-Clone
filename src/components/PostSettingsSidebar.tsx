import React, { useState } from 'react';
import { 
  Globe, Tag, Clock, Image as ImageIcon, X, Plus, Save, Eye, ChevronLeft
} from 'lucide-react';
import { Post } from '../types';
import { cn } from '../lib/utils';

interface PostSettingsSidebarProps {
  post: Post;
  onUpdate: (updates: Partial<Post>) => void;
  onClose: () => void;
}

export const PostSettingsSidebar = ({ post, onUpdate, onClose }: PostSettingsSidebarProps) => {
  const [newTag, setNewTag] = useState('');

  const addTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newTag.trim()) {
      if (!post.tags.includes(newTag.trim())) {
        onUpdate({ tags: [...post.tags, newTag.trim()] });
      }
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    onUpdate({ tags: post.tags.filter(t => t !== tagToRemove) });
  };

  return (
    <aside className="w-80 bg-white border-l border-zinc-200 h-full overflow-y-auto p-6 space-y-8 shadow-xl">
      <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
        <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Yazı Ayarları</h3>
        <button onClick={onClose} className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-400">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Yayınla Ayarları */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-zinc-900">
          <Globe className="w-4 h-4" />
          <h3 className="text-[10px] font-black uppercase tracking-widest">Yayınla</h3>
        </div>
        <div className="space-y-3 bg-zinc-50 p-4 rounded-2xl border border-zinc-100">
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">Durum:</span>
            <select 
              value={post.status}
              onChange={(e) => onUpdate({ status: e.target.value as any })}
              className="bg-transparent font-bold text-emerald-600 outline-none cursor-pointer"
            >
              <option value="Yayında">Yayında</option>
              <option value="Taslak">Taslak</option>
            </select>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">Görünürlük:</span>
            <span className="font-bold text-zinc-900">Herkese Açık</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-zinc-500">Yayınlanma:</span>
            <span className="font-bold text-zinc-900">{post.date}</span>
          </div>
        </div>
      </div>

      {/* Kategoriler */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-zinc-900">
          <Tag className="w-4 h-4" />
          <h3 className="text-[10px] font-black uppercase tracking-widest">Kategoriler</h3>
        </div>
        <div className="space-y-2">
          {['Pazarlama', 'Duyurular', 'Rehber', 'Teknoloji'].map(cat => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={post.category === cat}
                onChange={() => onUpdate({ category: cat })}
                className="rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-xs text-zinc-600 group-hover:text-zinc-900 transition-colors">{cat}</span>
            </label>
          ))}
          <button className="text-[10px] font-bold text-blue-600 hover:underline pt-2">
            + Yeni Kategori Ekle
          </button>
        </div>
      </div>

      {/* Etiketler */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-zinc-900">
          <Clock className="w-4 h-4" />
          <h3 className="text-[10px] font-black uppercase tracking-widest">Etiketler</h3>
        </div>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {post.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 px-2 py-1 bg-zinc-100 text-zinc-600 rounded-lg text-[10px] font-bold">
                {tag}
                <button onClick={() => removeTag(tag)} className="hover:text-red-500">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <input 
            type="text" 
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={addTag}
            placeholder="Etiket ekle..."
            className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/20 outline-none"
          />
        </div>
      </div>

      {/* Öne Çıkan Görsel */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-zinc-900">
          <ImageIcon className="w-4 h-4" />
          <h3 className="text-[10px] font-black uppercase tracking-widest">Öne Çıkan Görsel</h3>
        </div>
        <div className="aspect-video bg-zinc-50 border-2 border-dashed border-zinc-200 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-zinc-100 transition-colors">
          <ImageIcon className="w-6 h-6 text-zinc-300" />
          <span className="text-[10px] font-bold text-zinc-400">Görsel Ayarla</span>
        </div>
      </div>
    </aside>
  );
};
