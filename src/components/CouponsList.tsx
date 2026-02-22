import React, { useState } from 'react';
import { 
  Ticket, Plus, Search, Filter, MoreVertical, 
  Edit3, Trash2, Copy, CheckCircle2, AlertCircle,
  Clock, Calendar, Tag
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Coupon {
  id: number;
  code: string;
  type: 'Yüzde' | 'Sabit Tutar' | 'Ücretsiz Kargo';
  value: string;
  usageLimit: string;
  expiryDate: string;
  status: 'Aktif' | 'Pasif' | 'Süresi Dolmuş';
}

const INITIAL_COUPONS: Coupon[] = [
  { id: 1, code: 'YENIYIL2024', type: 'Yüzde', value: '%20', usageLimit: '150/500', expiryDate: '31 Ara 2024', status: 'Aktif' },
  { id: 2, code: 'HOŞGELDİN50', type: 'Sabit Tutar', value: '₺50', usageLimit: 'Unlimited', expiryDate: 'Yok', status: 'Aktif' },
  { id: 3, code: 'BEDAVAKARGO', type: 'Ücretsiz Kargo', value: '-', usageLimit: '45/100', expiryDate: '15 Mar 2024', status: 'Aktif' },
  { id: 4, code: 'ESKI_KUPON', type: 'Yüzde', value: '%10', usageLimit: '100/100', expiryDate: '01 Oca 2024', status: 'Süresi Dolmuş' },
];

export const CouponsList = () => {
  const [coupons, setCoupons] = useState<Coupon[]>(INITIAL_COUPONS);

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Kuponlar ve İndirimler</h2>
          <p className="text-sm text-zinc-500">Müşterileriniz için indirim kodları ve promosyonlar oluşturun.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95">
          <Plus className="w-4 h-4" />
          Yeni Kupon Oluştur
        </button>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Kupon kodu ara..." 
              className="w-full pl-11 pr-4 py-3 bg-white border border-zinc-200 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-3 bg-white border border-zinc-200 rounded-2xl text-sm font-bold text-zinc-600 hover:bg-zinc-50 transition-colors">
            <Filter className="w-4 h-4" />
            Filtrele
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-zinc-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50 text-[10px] font-black text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
              <th className="px-8 py-5">Kupon Kodu</th>
              <th className="px-8 py-5">Tür</th>
              <th className="px-8 py-5">Değer</th>
              <th className="px-8 py-5">Kullanım</th>
              <th className="px-8 py-5">Bitiş Tarihi</th>
              <th className="px-8 py-5">Durum</th>
              <th className="px-8 py-5 text-right">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {coupons.map((coupon) => (
              <tr key={coupon.id} className="hover:bg-zinc-50/50 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                      <Ticket className="w-4 h-4" />
                    </div>
                    <span className="font-black text-zinc-900 tracking-wider font-mono">{coupon.code}</span>
                    <button className="p-1.5 text-zinc-300 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-all">
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="text-xs font-bold text-zinc-600">{coupon.type}</span>
                </td>
                <td className="px-8 py-5">
                  <span className="text-sm font-black text-zinc-900">{coupon.value}</span>
                </td>
                <td className="px-8 py-5">
                  <div className="space-y-1.5 w-24">
                    <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                      <span>Limit</span>
                      <span>{coupon.usageLimit}</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all",
                          coupon.usageLimit === 'Unlimited' ? "w-0" : "bg-blue-500 w-[30%]"
                        )} 
                      />
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2 text-xs text-zinc-500 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                    {coupon.expiryDate}
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                    coupon.status === 'Aktif' ? "bg-emerald-50 text-emerald-600" :
                    coupon.status === 'Süresi Dolmuş' ? "bg-red-50 text-red-600" :
                    "bg-zinc-100 text-zinc-400"
                  )}>
                    {coupon.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
