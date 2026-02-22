import React, { useState } from 'react';
import { 
  Globe, Bell, Lock, CreditCard, 
  Store, Mail, Image as ImageIcon, 
  Save, ChevronRight, Shield, Smartphone,
  Key, Eye, EyeOff, Plus, Trash2, Edit3,
  CheckCircle2, AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

type SettingsTab = 'general' | 'notifications' | 'security' | 'payments' | 'emails';

export const Settings = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');

  const tabs = [
    { id: 'general', label: 'Genel Ayarlar', icon: Store },
    { id: 'notifications', label: 'Bildirimler', icon: Bell },
    { id: 'security', label: 'Güvenlik', icon: Lock },
    { id: 'payments', label: 'Ödeme Yöntemleri', icon: CreditCard },
    { id: 'emails', label: 'E-posta Şablonları', icon: Mail },
  ];

  return (
    <div className="p-8 max-w-5xl space-y-8">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Tabs */}
        <div className="w-full md:w-64 space-y-1 shrink-0">
          {tabs.map((tab) => (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id as SettingsTab)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                  : 'text-zinc-500 hover:bg-white hover:text-zinc-900'
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-6">
          <div className="bg-white p-8 rounded-[32px] border border-zinc-200 shadow-sm min-h-[600px] flex flex-col">
            
            {/* General Settings */}
            {activeTab === 'general' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="space-y-6">
                  <h3 className="text-lg font-black text-zinc-900 tracking-tight uppercase tracking-widest text-xs">Mağaza Bilgileri</h3>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Mağaza Adı</label>
                      <input type="text" defaultValue="My Awesome Store" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Mağaza Açıklaması</label>
                      <textarea defaultValue="En kaliteli ürünlerin adresi." className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none min-h-[100px] transition-all resize-none" />
                    </div>
                  </div>
                </div>
                <div className="pt-8 border-t border-zinc-100 space-y-6">
                  <h3 className="text-lg font-black text-zinc-900 tracking-tight uppercase tracking-widest text-xs">Logo & Favicon</h3>
                  <div className="flex gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Mağaza Logosu</label>
                      <div className="w-32 h-32 bg-zinc-50 border-2 border-dashed border-zinc-100 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-zinc-100 transition-colors">
                        <ImageIcon className="w-6 h-6 text-zinc-300" />
                        <span className="text-[10px] font-bold text-zinc-400">Yükle</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Settings */}
            {activeTab === 'notifications' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">E-posta Bildirimleri</h3>
                  <div className="space-y-4">
                    {[
                      { title: 'Yeni Sipariş', desc: 'Yeni bir sipariş geldiğinde e-posta al.' },
                      { title: 'Stok Uyarısı', desc: 'Ürün stoğu azaldığında bilgilendir.' },
                      { title: 'Müşteri Mesajı', desc: 'İletişim formundan mesaj geldiğinde haber ver.' },
                      { title: 'Sistem Güncellemeleri', desc: 'Önemli güncellemeler hakkında bilgi al.' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                        <div className="space-y-0.5">
                          <p className="text-sm font-bold text-zinc-900">{item.title}</p>
                          <p className="text-[10px] text-zinc-400 font-medium">{item.desc}</p>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" defaultChecked={i < 2} className="sr-only peer" />
                          <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Şifre Değiştir</h3>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Mevcut Şifre</label>
                      <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Yeni Şifre</label>
                        <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Yeni Şifre (Tekrar)</label>
                        <input type="password" placeholder="••••••••" className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-8 border-t border-zinc-100 space-y-6">
                  <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">İki Faktörlü Doğrulama (2FA)</h3>
                  <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white rounded-2xl text-blue-600 shadow-sm">
                        <Smartphone className="w-6 h-6" />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-sm font-bold text-blue-900">SMS ile Doğrulama</p>
                        <p className="text-[10px] text-blue-600 font-medium">Giriş yaparken telefonunuza kod gönderilir.</p>
                      </div>
                    </div>
                    <button className="px-6 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all">Etkinleştir</button>
                  </div>
                </div>
              </div>
            )}

            {/* Payments Settings */}
            {activeTab === 'payments' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Aktif Ödeme Yöntemleri</h3>
                    <button className="flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-blue-700">
                      <Plus className="w-3 h-3" /> Yeni Ekle
                    </button>
                  </div>
                  <div className="space-y-4">
                    {[
                      { name: 'Kredi Kartı (Iyzico)', status: 'Aktif', icon: CreditCard, color: 'blue' },
                      { name: 'PayPal', status: 'Pasif', icon: Globe, color: 'zinc' },
                      { name: 'Havale / EFT', status: 'Aktif', icon: Shield, color: 'emerald' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-5 bg-zinc-50 rounded-3xl border border-zinc-100 group hover:bg-white hover:shadow-xl hover:shadow-zinc-200/50 transition-all">
                        <div className="flex items-center gap-4">
                          <div className={cn("p-3 rounded-2xl", item.status === 'Aktif' ? "bg-blue-50 text-blue-600" : "bg-zinc-100 text-zinc-400")}>
                            <item.icon className="w-5 h-5" />
                          </div>
                          <div className="space-y-0.5">
                            <p className="text-sm font-bold text-zinc-900">{item.name}</p>
                            <span className={cn(
                              "text-[10px] font-black uppercase tracking-widest",
                              item.status === 'Aktif' ? "text-emerald-500" : "text-zinc-400"
                            )}>{item.status}</span>
                          </div>
                        </div>
                        <button className="p-2 text-zinc-300 hover:text-zinc-900 transition-colors">
                          <Edit3 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Email Templates Settings */}
            {activeTab === 'emails' && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Sistem E-postaları</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { title: 'Hoşgeldin Mesajı', type: 'Üyelik' },
                      { title: 'Sipariş Onayı', type: 'Satış' },
                      { title: 'Şifre Sıfırlama', type: 'Güvenlik' },
                      { title: 'Kargo Takip', type: 'Lojistik' },
                      { title: 'İptal Onayı', type: 'Satış' },
                      { title: 'Bülten Kaydı', type: 'Pazarlama' },
                    ].map((item, i) => (
                      <div key={i} className="p-5 bg-zinc-50 rounded-3xl border border-zinc-100 hover:bg-white hover:shadow-xl hover:shadow-zinc-200/50 transition-all cursor-pointer group">
                        <div className="flex items-center justify-between mb-3">
                          <div className="p-2 bg-white rounded-xl shadow-sm text-zinc-400 group-hover:text-blue-600 transition-colors">
                            <Mail className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{item.type}</span>
                        </div>
                        <p className="text-sm font-bold text-zinc-900 mb-1">{item.title}</p>
                        <p className="text-[10px] text-zinc-400 font-medium">Şablonu düzenlemek için tıklayın.</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div className="mt-auto pt-8 border-t border-zinc-100 flex justify-end">
              <button className="flex items-center gap-2 px-8 py-3 bg-zinc-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200 active:scale-95">
                <Save className="w-4 h-4" />
                Değişiklikleri Kaydet
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
