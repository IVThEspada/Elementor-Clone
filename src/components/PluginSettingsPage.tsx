import React from 'react';
import { Save, AlertCircle, Info, Settings as SettingsIcon } from 'lucide-react';

export const PluginSettingsPage = ({ plugin }: { plugin: any }) => {
  if (!plugin) return null;

  return (
    <div className="p-8 max-w-4xl space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`p-4 rounded-2xl bg-${plugin.color}-50 text-${plugin.color}-600`}>
            <plugin.icon className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-zinc-900 tracking-tight">{plugin.name} Ayarları</h2>
            <p className="text-sm text-zinc-500">Versiyon {plugin.version} • {plugin.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold">
          Durum: Etkin
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm space-y-8">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <SettingsIcon className="w-5 h-5 text-zinc-400" />
            <h3 className="text-lg font-black text-zinc-900 tracking-tight">Yapılandırma</h3>
          </div>

          <div className="grid gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">API Anahtarı / Lisans</label>
              <input 
                type="password" 
                placeholder="••••••••••••••••"
                className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-100">
              <div className="space-y-1">
                <p className="text-sm font-bold text-zinc-900">Otomatik Güncelleme</p>
                <p className="text-xs text-zinc-500">Yeni sürümler çıktığında eklentiyi otomatik güncelle.</p>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
                <span className="inline-block h-4 w-4 transform translate-x-6 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-100">
              <div className="space-y-1">
                <p className="text-sm font-bold text-zinc-900">Hata Ayıklama Modu</p>
                <p className="text-xs text-zinc-500">Sorun giderme için detaylı log kaydı tut.</p>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-zinc-200">
                <span className="inline-block h-4 w-4 transform translate-x-1 rounded-full bg-white transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-3">
          <Info className="w-5 h-5 text-blue-600 shrink-0" />
          <p className="text-xs text-blue-700 leading-relaxed">
            Bu eklentiye ait daha fazla ayar için dökümantasyonu inceleyebilirsiniz. Bazı ayarlar web sitenizin performansını etkileyebilir.
          </p>
        </div>

        <div className="pt-8 border-t border-zinc-100 flex justify-end">
          <button className="flex items-center gap-2 px-8 py-3 bg-zinc-900 text-white rounded-xl font-black text-sm uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl active:scale-95">
            <Save className="w-4 h-4" />
            Ayarları Kaydet
          </button>
        </div>
      </div>
    </div>
  );
};
