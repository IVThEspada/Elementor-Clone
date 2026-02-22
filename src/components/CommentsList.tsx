import React from 'react';
import { MessageSquare, Check, X, Trash2, User } from 'lucide-react';

const comments = [
  { id: 1, author: 'Ahmet Yılmaz', content: 'Harika bir ürün, çok memnun kaldım!', post: 'Kablosuz Kulaklık İncelemesi', date: '2 saat önce', status: 'Onaylandı' },
  { id: 2, author: 'Ayşe Demir', content: 'Kargo biraz geç geldi ama ürün güzel.', post: 'Yeni Koleksiyon', date: '5 saat önce', status: 'Beklemede' },
  { id: 3, author: 'Mehmet Kaya', content: 'Fiyat performans ürünü diyebilirim.', post: 'Mekanik Klavye Rehberi', date: '1 gün önce', status: 'Onaylandı' },
];

export const CommentsList = () => {
  return (
    <div className="p-8 space-y-6">
      <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Yorumlar</h2>

      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex gap-6 group">
            <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center shrink-0">
              <User className="w-6 h-6 text-zinc-400" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-bold text-zinc-900">{comment.author}</span>
                  <span className="text-zinc-400 text-xs ml-2">üzerinde</span>
                  <span className="text-blue-600 text-xs font-bold ml-1 hover:underline cursor-pointer">{comment.post}</span>
                </div>
                <span className="text-xs text-zinc-400">{comment.date}</span>
              </div>
              <p className="text-sm text-zinc-600 leading-relaxed">{comment.content}</p>
              <div className="flex items-center gap-4 pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {comment.status === 'Beklemede' && (
                  <button className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase tracking-widest hover:bg-emerald-50 px-2 py-1 rounded-md transition-colors">
                    <Check className="w-3 h-3" /> Onayla
                  </button>
                )}
                <button className="flex items-center gap-1 text-[10px] font-bold text-blue-600 uppercase tracking-widest hover:bg-blue-50 px-2 py-1 rounded-md transition-colors">
                  Yanıtla
                </button>
                <button className="flex items-center gap-1 text-[10px] font-bold text-red-600 uppercase tracking-widest hover:bg-red-50 px-2 py-1 rounded-md transition-colors">
                  <Trash2 className="w-3 h-3" /> Sil
                </button>
              </div>
            </div>
            <div className="shrink-0">
              <span className={`px-2 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest ${
                comment.status === 'Onaylandı' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {comment.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
