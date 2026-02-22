import React from 'react';
import { 
  User as UserIcon, Mail, Phone, MapPin, 
  Camera, Shield, Key, LogOut, Save
} from 'lucide-react';

export const Profile = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      {/* Header Profile Info */}
      <div className="relative h-48 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl overflow-hidden shadow-xl">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
        <div className="absolute -bottom-12 left-12 flex items-end gap-6">
          <div className="relative group">
            <div className="w-32 h-32 rounded-3xl bg-white p-1 shadow-2xl">
              <div className="w-full h-full rounded-2xl bg-zinc-100 flex items-center justify-center text-3xl font-black text-zinc-400">
                AD
              </div>
            </div>
            <button className="absolute bottom-2 right-2 p-2 bg-zinc-900 text-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div className="mb-14 space-y-1">
            <h2 className="text-2xl font-black text-white tracking-tight">Admin User</h2>
            <p className="text-blue-100 text-sm font-medium opacity-80">Sistem Yöneticisi</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        {/* Left Column - Quick Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm space-y-6">
            <h3 className="font-black text-zinc-900 text-sm uppercase tracking-widest">Hızlı Bilgiler</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-zinc-50 rounded-lg text-zinc-400">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-zinc-600">admin@example.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-zinc-50 rounded-lg text-zinc-400">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-zinc-600">+90 555 123 45 67</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="p-2 bg-zinc-50 rounded-lg text-zinc-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-zinc-600">İstanbul, Türkiye</span>
              </div>
            </div>
            <button className="w-full py-3 border border-red-100 text-red-600 rounded-xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
              <LogOut className="w-4 h-4" />
              Oturumu Kapat
            </button>
          </div>
        </div>

        {/* Right Column - Forms */}
        <div className="md:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <UserIcon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-zinc-900 tracking-tight">Kişisel Bilgiler</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Ad Soyad</label>
                  <input 
                    type="text" 
                    defaultValue="Admin User"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">E-posta</label>
                  <input 
                    type="email" 
                    defaultValue="admin@example.com"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-zinc-100 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                  <Key className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-zinc-900 tracking-tight">Şifre Değiştir</h3>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Mevcut Şifre</label>
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Yeni Şifre</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Şifre Tekrar</label>
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-zinc-100 flex justify-end">
              <button className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl active:scale-95">
                <Save className="w-4 h-4" />
                Profili Güncelle
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
