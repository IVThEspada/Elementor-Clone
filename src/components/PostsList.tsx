import React, { useState } from 'react';
import { 
  FileEdit, Search, Plus, MoreVertical, Calendar, User, 
  Edit3, Trash2, ExternalLink, Check, X, Tag
} from 'lucide-react';
import { cn } from '../lib/utils';

import { Post } from '../types';

const CATEGORIES = ['Pazarlama', 'Duyurular', 'Rehber', 'Teknoloji', 'Genel'];

interface PostsListProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  onEdit: (id: number) => void;
}

export const PostsList = ({ posts, setPosts, onEdit }: PostsListProps) => {
  const [quickEditId, setQuickEditId] = useState<number | null>(null);
  const [editData, setEditData] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Tüm Kategoriler');

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleQuickEdit = (post: any) => {
    setQuickEditId(post.id);
    setEditData({ ...post });
  };

  const handleTitleChange = (newTitle: string) => {
    setEditData({ 
      ...editData, 
      title: newTitle,
      slug: generateSlug(newTitle)
    });
  };

  const saveQuickEdit = () => {
    setPosts(prev => prev.map(p => p.id === quickEditId ? editData : p));
    setQuickEditId(null);
    setEditData(null);
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'Tüm Kategoriler' || post.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Tüm Yazılar</h2>
          <p className="text-sm text-zinc-500">İçeriklerinizi yönetin ve yeni yazılar oluşturun.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Yeni Yazı Ekle
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/30">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Yazılarda ara..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none w-64 transition-all"
              />
            </div>
            <select 
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-sm bg-white border border-zinc-200 rounded-xl px-3 py-2 outline-none cursor-pointer hover:bg-zinc-50 transition-colors"
            >
              <option>Tüm Kategoriler</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
              <th className="px-6 py-4">Başlık</th>
              <th className="px-6 py-4">Yazar</th>
              <th className="px-6 py-4">Kategori</th>
              <th className="px-6 py-4">Tarih</th>
              <th className="px-6 py-4">Durum</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {filteredPosts.map((post) => (
              <React.Fragment key={post.id}>
                <tr className={cn(
                  "transition-colors group",
                  quickEditId === post.id ? "bg-blue-50/30" : "hover:bg-zinc-50/50"
                )}>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <span 
                        onClick={() => onEdit(post.id)}
                        className="font-bold text-zinc-900 hover:text-blue-600 cursor-pointer block"
                      >
                        {post.title}
                      </span>
                      <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold uppercase tracking-wider">
                        <button onClick={() => onEdit(post.id)} className="text-blue-600 hover:underline">Düzenle</button>
                        <button onClick={() => handleQuickEdit(post)} className="text-amber-600 hover:underline">Hızlı Düzenle</button>
                        <button className="text-red-600 hover:underline">Sil</button>
                        <button className="text-zinc-400 hover:underline">Görüntüle</button>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                      <User className="w-3 h-3" />
                      {post.author}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm text-zinc-500">
                      <Tag className="w-3 h-3" />
                      {post.category}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-zinc-400">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      post.status === 'Yayında' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {post.status}
                    </span>
                  </td>
                </tr>

                {/* Quick Edit Row */}
                {quickEditId === post.id && (
                  <tr className="bg-blue-50/50 border-y border-blue-100">
                    <td colSpan={5} className="px-6 py-6">
                      <div className="space-y-6">
                        <div className="flex items-center gap-2 text-blue-600">
                          <Edit3 className="w-4 h-4" />
                          <h4 className="text-xs font-black uppercase tracking-widest">Hızlı Düzenle</h4>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Başlık</label>
                            <input 
                              type="text" 
                              value={editData.title}
                              onChange={(e) => handleTitleChange(e.target.value)}
                              className="w-full px-3 py-2 bg-white border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Kısa İsim (Slug)</label>
                            <input 
                              type="text" 
                              value={editData.slug}
                              onChange={(e) => setEditData({ ...editData, slug: e.target.value })}
                              className="w-full px-3 py-2 bg-white border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                            />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Kategori</label>
                            <select 
                              value={editData.category}
                              onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                              className="w-full px-3 py-2 bg-white border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none"
                            >
                              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                            </select>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-blue-100">
                          <div className="flex items-center gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input 
                                type="radio" 
                                name="status" 
                                checked={editData.status === 'Yayında'}
                                onChange={() => setEditData({ ...editData, status: 'Yayında' })}
                                className="text-blue-600 focus:ring-blue-500"
                              />
                              <span className="text-xs font-bold text-zinc-600">Yayında</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input 
                                type="radio" 
                                name="status" 
                                checked={editData.status === 'Taslak'}
                                onChange={() => setEditData({ ...editData, status: 'Taslak' })}
                                className="text-blue-600 focus:ring-blue-500"
                              />
                              <span className="text-xs font-bold text-zinc-600">Taslak</span>
                            </label>
                          </div>
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => setQuickEditId(null)}
                              className="px-4 py-2 text-zinc-500 text-xs font-bold uppercase tracking-widest hover:text-zinc-700 transition-colors"
                            >
                              İptal
                            </button>
                            <button 
                              onClick={saveQuickEdit}
                              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
                            >
                              <Check className="w-4 h-4" />
                              Güncelle
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
