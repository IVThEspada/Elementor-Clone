import React, { useState } from 'react';
import { 
  X, Save, User as UserIcon, Mail, Shield, CheckCircle2, AlertCircle
} from 'lucide-react';
import { User } from '../types';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

interface UserEditorProps {
  user: User;
  onSave: (updatedUser: User) => void;
  onClose: () => void;
}

export const UserEditor = ({ user, onSave, onClose }: UserEditorProps) => {
  const [editedUser, setEditedUser] = useState<User>({ ...user });

  const roles = ['Yönetici', 'Editör', 'Müşteri Hizmetleri', 'Kullanıcı'];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
      />

      {/* Modal Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-white rounded-[32px] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <header className="p-8 border-b border-zinc-100 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <UserIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-zinc-900 uppercase tracking-widest">Kullanıcı Düzenle</h2>
              <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">ID: #{user.id}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-50 rounded-xl text-zinc-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </header>

        <div className="p-8 space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Ad Soyad</label>
            <div className="relative">
              <UserIcon className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input 
                type="text" 
                value={editedUser.name}
                onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-zinc-50 border border-zinc-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                placeholder="Kullanıcı adı..."
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">E-posta Adresi</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input 
                type="email" 
                value={editedUser.email}
                onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-zinc-50 border border-zinc-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                placeholder="E-posta..."
              />
            </div>
          </div>

          {/* Role */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Rol</label>
            <div className="relative">
              <Shield className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
              <select 
                value={editedUser.role}
                onChange={(e) => setEditedUser({ ...editedUser, role: e.target.value })}
                className="w-full pl-11 pr-4 py-3 bg-zinc-50 border border-zinc-100 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none transition-all appearance-none cursor-pointer"
              >
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Status Toggle */}
          <div className="pt-4">
            <label className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100 cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "p-2 rounded-xl",
                  editedUser.status === 'Aktif' ? "bg-emerald-50 text-emerald-600" : "bg-zinc-100 text-zinc-400"
                )}>
                  {editedUser.status === 'Aktif' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-zinc-900">Hesap Durumu</span>
                  <p className="text-[10px] text-zinc-400 font-medium">{editedUser.status === 'Aktif' ? 'Kullanıcı aktif ve sisteme erişebilir.' : 'Kullanıcı pasif durumda.'}</p>
                </div>
              </div>
              <div className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={editedUser.status === 'Aktif'}
                  onChange={(e) => setEditedUser({ ...editedUser, status: e.target.checked ? 'Aktif' : 'Pasif' })}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </div>
            </label>
          </div>
        </div>

        {/* Footer */}
        <footer className="p-8 bg-zinc-50 border-t border-zinc-100 flex items-center gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 text-xs font-black uppercase tracking-widest text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            İptal
          </button>
          <button 
            onClick={() => onSave(editedUser)}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-zinc-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200 active:scale-95"
          >
            <Save className="w-4 h-4" />
            Kaydet
          </button>
        </footer>
      </motion.div>
    </div>
  );
};
