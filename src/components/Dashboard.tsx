import React from 'react';
import { 
  TrendingUp, Users, ShoppingBag, DollarSign, 
  ArrowUpRight, ArrowDownRight, Package, Clock, 
  ChevronRight, MoreVertical 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line,
  AreaChart, Area
} from 'recharts';

const data = [
  { name: 'Pzt', sales: 4000, orders: 240 },
  { name: 'Sal', sales: 3000, orders: 198 },
  { name: 'Çar', sales: 2000, orders: 150 },
  { name: 'Per', sales: 2780, orders: 210 },
  { name: 'Cum', sales: 1890, orders: 120 },
  { name: 'Cmt', sales: 2390, orders: 180 },
  { name: 'Paz', sales: 3490, orders: 250 },
];

const recentOrders = [
  { id: '#ORD-7721', customer: 'Ahmet Yılmaz', product: 'Kablosuz Kulaklık', amount: '₺1.299', status: 'Tamamlandı', date: '10 dk önce' },
  { id: '#ORD-7720', customer: 'Ayşe Demir', product: 'Akıllı Saat v2', amount: '₺2.450', status: 'Hazırlanıyor', date: '25 dk önce' },
  { id: '#ORD-7719', customer: 'Mehmet Kaya', product: 'Mekanik Klavye', amount: '₺850', status: 'Beklemede', date: '1 saat önce' },
  { id: '#ORD-7718', customer: 'Canan Öz', product: 'Gaming Mouse', amount: '₺450', status: 'Tamamlandı', date: '3 saat önce' },
  { id: '#ORD-7717', customer: 'Bülent Ece', product: 'USB-C Hub', amount: '₺320', status: 'İptal Edildi', date: '5 saat önce' },
];

export const Dashboard = () => {
  return (
    <div className="p-8 space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Toplam Satış', value: '₺124.500', icon: DollarSign, trend: '+12.5%', isUp: true, bg: 'bg-blue-50', text: 'text-blue-600' },
          { label: 'Yeni Siparişler', value: '1,240', icon: ShoppingBag, trend: '+5.2%', isUp: true, bg: 'bg-emerald-50', text: 'text-emerald-600' },
          { label: 'Toplam Müşteri', value: '45,200', icon: Users, trend: '-2.1%', isUp: false, bg: 'bg-purple-50', text: 'text-purple-600' },
          { label: 'Ortalama Sepet', value: '₺420', icon: TrendingUp, trend: '+8.4%', isUp: true, bg: 'bg-amber-50', text: 'text-amber-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.text}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold ${stat.isUp ? 'text-emerald-600' : 'text-red-600'}`}>
                {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black text-zinc-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-zinc-900 tracking-tight">Satış Performansı</h3>
            <select className="text-xs font-bold bg-zinc-50 border-none rounded-lg px-3 py-2 outline-none">
              <option>Son 7 Gün</option>
              <option>Son 30 Gün</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#a1a1aa'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#a1a1aa'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-zinc-900 tracking-tight">Sipariş Hacmi</h3>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                <div className="w-3 h-3 rounded-full bg-blue-500" /> Siparişler
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#a1a1aa'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#a1a1aa'}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="orders" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Orders & Inventory */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
            <h3 className="font-black text-zinc-900 tracking-tight">Son Siparişler</h3>
            <button className="text-xs font-bold text-blue-600 hover:underline">Tümünü Gör</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-50 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  <th className="px-6 py-4">Sipariş</th>
                  <th className="px-6 py-4">Müşteri</th>
                  <th className="px-6 py-4">Ürün</th>
                  <th className="px-6 py-4">Tutar</th>
                  <th className="px-6 py-4">Durum</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {recentOrders.map((order, i) => (
                  <tr key={i} className="hover:bg-zinc-50/50 transition-colors group">
                    <td className="px-6 py-4 text-sm font-bold text-zinc-900">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-zinc-600">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-zinc-500">{order.product}</td>
                    <td className="px-6 py-4 text-sm font-black text-zinc-900">{order.amount}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        order.status === 'Tamamlandı' ? 'bg-emerald-100 text-emerald-700' :
                        order.status === 'Hazırlanıyor' ? 'bg-blue-100 text-blue-700' :
                        order.status === 'Beklemede' ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-zinc-400 hover:text-zinc-600 rounded-lg">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
            <h3 className="font-black text-zinc-900 tracking-tight">Stok Uyarıları</h3>
            <Package className="w-5 h-5 text-zinc-400" />
          </div>
          <div className="flex-1 p-6 space-y-6">
            {[
              { name: 'iPhone 15 Pro Max', stock: 2, bg: 'bg-red-50', text: 'text-red-600' },
              { name: 'AirPods Pro 2', stock: 5, bg: 'bg-amber-50', text: 'text-amber-600' },
              { name: 'MacBook Air M3', stock: 3, bg: 'bg-red-50', text: 'text-red-600' },
              { name: 'Apple Watch Ultra', stock: 8, bg: 'bg-amber-50', text: 'text-amber-600' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-zinc-900">{item.name}</p>
                  <p className="text-xs text-zinc-400">Kalan Stok: {item.stock}</p>
                </div>
                <div className={`px-3 py-1 rounded-lg ${item.bg} ${item.text} text-[10px] font-bold uppercase`}>
                  Kritik
                </div>
              </div>
            ))}
          </div>
          <button className="m-6 py-3 bg-zinc-900 text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-zinc-800 transition-colors">
            Stok Yönetimi
          </button>
        </div>
      </div>
    </div>
  );
};
