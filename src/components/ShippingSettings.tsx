import React, { useState } from 'react';
import { 
  Truck, Package, MapPin, Settings2, 
  Plus, Trash2, Edit3, Save, CheckCircle2,
  AlertCircle, ChevronRight, Globe, Building2
} from 'lucide-react';
import { cn } from '../lib/utils';

export const ShippingSettings = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'carriers'>('general');

  const carriers = [
    { id: 1, name: 'Aras Kargo', status: 'Aktif', logo: 'AK', trackingUrl: 'https://aras.com/track?id=' },
    { id: 2, name: 'Yurtiçi Kargo', status: 'Aktif', logo: 'YK', trackingUrl: 'https://yurtici.com/track?id=' },
    { id: 3, name: 'MNG Kargo', status: 'Pasif', logo: 'MK', trackingUrl: 'https://mng.com/track?id=' },
    { id: 4, name: 'PTT Kargo', status: 'Aktif', logo: 'PK', trackingUrl: 'https://ptt.com/track?id=' },
  ];

  return (
    <div className="p-8 max-w-5xl space-y-8">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Kargo ve Teslimat</h2>
          <p className="text-sm text-zinc-500">Gönderim bölgelerini, kargo ücretlerini ve kurye firmalarını yönetin.</p>
        </div>
      </div>

      <div className="flex gap-2 p-1 bg-zinc-100 w-fit rounded-2xl">
        <button 
          onClick={() => setActiveTab('general')}
          className={cn(
            "px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
            activeTab === 'general' ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
          )}
        >
          Genel Ayarlar
        </button>
        <button 
          onClick={() => setActiveTab('carriers')}
          className={cn(
            "px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
            activeTab === 'carriers' ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
          )}
        >
          Kargo Firmaları
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {activeTab === 'general' ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Shipping Zones */}
            <div className="bg-white rounded-[32px] border border-zinc-200 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-zinc-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-zinc-900 tracking-tight">Gönderim Bölgeleri</h3>
                    <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest">Kargo ücretlerini bölgelere göre belirleyin</p>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-zinc-800 transition-all">
                  <Plus className="w-3 h-3" /> Bölge Ekle
                </button>
              </div>
              <div className="divide-y divide-zinc-50">
                {[
                  { name: 'Türkiye (Tüm Şehirler)', method: 'Sabit Fiyat', price: '₺49.90', status: 'Aktif' },
                  { name: 'Avrupa', method: 'Ağırlığa Göre', price: '₺450.00+', status: 'Aktif' },
                  { name: 'Amerika & Kanada', method: 'Sabit Fiyat', price: '₺850.00', status: 'Pasif' },
                ].map((zone, i) => (
                  <div key={i} className="p-6 flex items-center justify-between hover:bg-zinc-50 transition-colors group">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 group-hover:text-blue-600 group-hover:bg-white group-hover:shadow-sm transition-all">
                        <Globe className="w-6 h-6" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm font-black text-zinc-900">{zone.name}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{zone.method}</span>
                          <span className="w-1 h-1 rounded-full bg-zinc-200" />
                          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{zone.price}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                        zone.status === 'Aktif' ? "bg-emerald-50 text-emerald-600" : "bg-zinc-100 text-zinc-400"
                      )}>{zone.status}</span>
                      <button className="p-2 text-zinc-300 hover:text-zinc-900 transition-colors">
                        <Edit3 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Free Shipping Rules */}
            <div className="bg-white rounded-[32px] border border-zinc-200 shadow-sm p-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                  <Package className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-zinc-900 tracking-tight">Ücretsiz Kargo Kuralları</h3>
                  <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest">Belirli limitlerin üzerindeki siparişler için</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Minimum Sipariş Tutarı</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 font-bold text-sm">₺</span>
                    <input type="number" defaultValue="750" className="w-full pl-8 pr-4 py-3 bg-zinc-50 border border-zinc-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Geçerli Bölgeler</label>
                  <select className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none transition-all appearance-none cursor-pointer">
                    <option>Sadece Türkiye</option>
                    <option>Tüm Bölgeler</option>
                    <option>Seçili Ülkeler</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {carriers.map((carrier) => (
                <div key={carrier.id} className="bg-white rounded-[32px] border border-zinc-200 shadow-sm p-8 hover:shadow-xl hover:shadow-zinc-200/50 transition-all group">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg shadow-sm transition-all",
                        carrier.status === 'Aktif' ? "bg-blue-600 text-white" : "bg-zinc-100 text-zinc-400"
                      )}>
                        {carrier.logo}
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-zinc-900">{carrier.name}</h4>
                        <span className={cn(
                          "text-[10px] font-black uppercase tracking-widest",
                          carrier.status === 'Aktif' ? "text-emerald-500" : "text-zinc-400"
                        )}>{carrier.status}</span>
                      </div>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={carrier.status === 'Aktif'} className="sr-only peer" />
                      <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Takip URL Şablonu</label>
                      <input 
                        type="text" 
                        defaultValue={carrier.trackingUrl}
                        className="w-full px-4 py-2 bg-zinc-50 border border-zinc-100 rounded-xl text-[10px] font-mono focus:ring-2 focus:ring-blue-500/20 outline-none" 
                      />
                    </div>
                    <div className="flex items-center gap-2 pt-2">
                      <button className="flex-1 py-2.5 bg-zinc-50 text-zinc-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-zinc-100 transition-all flex items-center justify-center gap-2">
                        <Settings2 className="w-3 h-3" /> API Ayarları
                      </button>
                      <button className="p-2.5 text-zinc-300 hover:text-red-600 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              <button className="bg-zinc-50 rounded-[32px] border-2 border-dashed border-zinc-200 p-8 flex flex-col items-center justify-center gap-4 hover:bg-white hover:border-blue-400 hover:shadow-xl hover:shadow-blue-100 transition-all group min-h-[240px]">
                <div className="p-4 rounded-2xl bg-white text-zinc-300 group-hover:text-blue-500 shadow-sm transition-colors">
                  <Plus className="w-8 h-8" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-black text-zinc-900 uppercase tracking-widest">Yeni Firma Ekle</p>
                  <p className="text-xs text-zinc-400 font-bold mt-1">API entegrasyonu ile bağlayın</p>
                </div>
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end pt-4">
        <button className="flex items-center gap-2 px-8 py-3 bg-zinc-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200 active:scale-95">
          <Save className="w-4 h-4" />
          Ayarları Kaydet
        </button>
      </div>
    </div>
  );
};
