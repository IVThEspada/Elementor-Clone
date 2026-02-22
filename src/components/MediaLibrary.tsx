import React, { useState } from 'react';
import { 
  Search, Upload, Grid, List as ListIcon, MoreVertical, 
  Image as ImageIcon, X, Save, Info, Trash2
} from 'lucide-react';
import { cn } from '../lib/utils';

interface MediaItem {
  id: number;
  url: string;
  name: string;
  alt: string;
  type: string;
  size: string;
  dimensions: string;
  date: string;
}

const INITIAL_MEDIA: MediaItem[] = [...Array(12)].map((_, i) => ({
  id: i + 1,
  url: `https://picsum.photos/seed/${i + 10}/800/800`,
  name: `gorsel-${i + 1}.jpg`,
  alt: `Açıklama metni ${i + 1}`,
  type: 'image/jpeg',
  size: '1.2 MB',
  dimensions: '1920x1080',
  date: '2024-03-20'
}));

export const MediaLibrary = () => {
  const [media, setMedia] = useState<MediaItem[]>(INITIAL_MEDIA);
  const [editingItem, setEditingItem] = useState<MediaItem | null>(null);
  const [tempData, setTempData] = useState({ name: '', alt: '' });
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleEdit = (item: MediaItem) => {
    setEditingItem(item);
    setTempData({ name: item.name, alt: item.alt });
  };

  const handleSave = () => {
    if (!editingItem) return;
    setMedia(prev => prev.map(m => 
      m.id === editingItem.id ? { ...m, name: tempData.name, alt: tempData.alt } : m
    ));
    setEditingItem(null);
  };

  const filteredMedia = media.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.alt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || 
                         (filterType === 'image' && item.type.startsWith('image/')) ||
                         (filterType === 'video' && item.type.startsWith('video/')) ||
                         (filterType === 'document' && !item.type.startsWith('image/') && !item.type.startsWith('video/'));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8 space-y-6 relative min-h-full">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Medya Kütüphanesi</h2>
          <p className="text-sm text-zinc-500">Web sitenizdeki tüm görselleri ve dosyaları yönetin.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm">
          <Upload className="w-4 h-4" />
          Yeni Ekle
        </button>
      </div>

      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex bg-zinc-100 p-1 rounded-lg">
            <button 
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 rounded-md transition-all",
                viewMode === 'grid' ? "bg-white text-blue-600 shadow-sm" : "text-zinc-400 hover:text-zinc-600"
              )}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn(
                "p-2 rounded-md transition-all",
                viewMode === 'list' ? "bg-white text-blue-600 shadow-sm" : "text-zinc-400 hover:text-zinc-600"
              )}
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="text-sm bg-zinc-50 border-none rounded-lg px-3 py-2 outline-none cursor-pointer hover:bg-zinc-100 transition-colors"
          >
            <option value="all">Tüm Medya Öğeleri</option>
            <option value="image">Resimler</option>
            <option value="video">Videolar</option>
            <option value="document">Belgeler</option>
          </select>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Medya ara..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2 bg-zinc-50 border-transparent rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none w-64"
          />
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredMedia.map((item) => (
            <div 
              key={item.id} 
              className="aspect-square bg-zinc-100 rounded-2xl border border-zinc-200 overflow-hidden group relative cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all shadow-sm"
            >
              <img 
                src={item.url} 
                alt={item.alt} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEdit(item);
                  }}
                  className="p-2 bg-white rounded-full text-zinc-900 shadow-xl hover:scale-110 transition-transform"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[10px] text-white font-bold truncate">{item.name}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                <th className="px-6 py-4">Dosya</th>
                <th className="px-6 py-4">İsim</th>
                <th className="px-6 py-4">Tür</th>
                <th className="px-6 py-4">Boyut</th>
                <th className="px-6 py-4">Tarih</th>
                <th className="px-6 py-4 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {filteredMedia.map((item) => (
                <tr key={item.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-6 py-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200">
                      <img src={item.url} alt={item.alt} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <div className="space-y-0.5">
                      <p className="text-sm font-bold text-zinc-900">{item.name}</p>
                      <p className="text-xs text-zinc-400 truncate max-w-[200px]">{item.alt}</p>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-xs text-zinc-500 uppercase font-medium">{item.type.split('/')[1]}</span>
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-xs text-zinc-500">{item.size}</span>
                  </td>
                  <td className="px-6 py-3">
                    <span className="text-xs text-zinc-500">{item.date}</span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button 
                      onClick={() => handleEdit(item)}
                      className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filteredMedia.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="p-6 bg-zinc-100 rounded-full text-zinc-300">
            <ImageIcon className="w-12 h-12" />
          </div>
          <div className="text-center">
            <p className="text-zinc-900 font-bold">Sonuç bulunamadı</p>
            <p className="text-sm text-zinc-500">Arama kriterlerinizi değiştirmeyi deneyin.</p>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-200">
            {/* Preview Area */}
            <div className="flex-1 bg-zinc-100 flex items-center justify-center p-8 relative">
              <img 
                src={editingItem.url} 
                alt={editingItem.alt} 
                className="max-w-full max-h-[500px] object-contain rounded-xl shadow-lg"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => setEditingItem(null)}
                className="absolute top-4 left-4 p-2 bg-white/80 hover:bg-white rounded-full text-zinc-500 transition-colors md:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Area */}
            <div className="w-full md:w-80 bg-white border-l border-zinc-100 flex flex-col">
              <div className="p-6 border-b border-zinc-50 flex items-center justify-between">
                <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Dosya Detayları</h3>
                <button 
                  onClick={() => setEditingItem(null)}
                  className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-400 transition-colors hidden md:block"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Dosya İsmi</label>
                    <input 
                      type="text" 
                      value={tempData.name}
                      onChange={(e) => setTempData({ ...tempData, name: e.target.value })}
                      className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Alt Metin (SEO)</label>
                    <textarea 
                      value={tempData.alt}
                      onChange={(e) => setTempData({ ...tempData, alt: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
                      placeholder="Görsel açıklaması girin..."
                    />
                  </div>
                </div>

                <div className="bg-zinc-50 p-4 rounded-2xl border border-zinc-100 space-y-3">
                  <div className="flex items-center gap-2 text-zinc-400">
                    <Info className="w-3 h-3" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Bilgiler</span>
                  </div>
                  <div className="grid grid-cols-2 gap-y-2 text-[10px]">
                    <span className="text-zinc-400">Boyut:</span>
                    <span className="text-zinc-900 font-bold text-right">{editingItem.size}</span>
                    <span className="text-zinc-400">Çözünürlük:</span>
                    <span className="text-zinc-900 font-bold text-right">{editingItem.dimensions}</span>
                    <span className="text-zinc-400">Tarih:</span>
                    <span className="text-zinc-900 font-bold text-right">{editingItem.date}</span>
                    <span className="text-zinc-400">Tür:</span>
                    <span className="text-zinc-900 font-bold text-right uppercase">{editingItem.type.split('/')[1]}</span>
                  </div>
                </div>

                <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 rounded-xl text-xs font-bold transition-colors">
                  <Trash2 className="w-4 h-4" />
                  Kalıcı Olarak Sil
                </button>
              </div>

              <div className="p-6 border-t border-zinc-50 bg-zinc-50/50">
                <button 
                  onClick={handleSave}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl active:scale-95"
                >
                  <Save className="w-4 h-4" />
                  Değişiklikleri Kaydet
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
