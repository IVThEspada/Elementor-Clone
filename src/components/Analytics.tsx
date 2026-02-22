import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  Users, MousePointer2, Clock, Globe, Smartphone, Monitor, 
  ArrowUpRight, ArrowDownRight, UserCheck, MapPin
} from 'lucide-react';
import { cn } from '../lib/utils';

const VISIT_DATA = [
  { name: 'Pzt', visits: 4000, orders: 240 },
  { name: 'Sal', visits: 3000, orders: 198 },
  { name: 'Çar', visits: 2000, orders: 150 },
  { name: 'Per', visits: 2780, orders: 190 },
  { name: 'Cum', visits: 1890, orders: 120 },
  { name: 'Cmt', visits: 2390, orders: 170 },
  { name: 'Paz', visits: 3490, orders: 210 },
];

const DEVICE_DATA = [
  { name: 'Mobil', value: 65, color: '#3b82f6' },
  { name: 'Masaüstü', value: 30, color: '#10b981' },
  { name: 'Tablet', value: 5, color: '#f59e0b' },
];

const USER_BEHAVIOR = [
  { name: '00:00', active: 120 },
  { name: '04:00', active: 45 },
  { name: '08:00', active: 380 },
  { name: '12:00', active: 850 },
  { name: '16:00', active: 920 },
  { name: '20:00', active: 640 },
  { name: '23:59', active: 210 },
];

const TOP_PAGES = [
  { path: '/urunler/kablosuz-kulaklik', views: '12.4k', bounce: '24%' },
  { path: '/blog/eticaret-satis-artirma', views: '8.2k', bounce: '32%' },
  { path: '/', views: '24.5k', bounce: '18%' },
  { path: '/sepet', views: '4.1k', bounce: '45%' },
];

export const Analytics = () => {
  return (
    <div className="p-8 space-y-8 bg-zinc-50 min-h-full">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Analitik ve Kullanıcı Davranışı</h2>
          <p className="text-sm text-zinc-500">Ziyaretçi verilerini ve alışveriş alışkanlıklarını takip edin.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-white border border-zinc-200 rounded-xl px-4 py-2 text-sm font-bold outline-none shadow-sm">
            <option>Son 7 Gün</option>
            <option>Son 30 Gün</option>
            <option>Son 1 Yıl</option>
          </select>
          <button className="px-4 py-2 bg-zinc-900 text-white rounded-xl text-sm font-bold hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200">
            Raporu İndir
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Toplam Ziyaretçi', value: '45.2k', change: '+12.5%', up: true, icon: Users, color: 'blue' },
          { label: 'Tıklama Oranı', value: '3.42%', change: '-2.1%', up: false, icon: MousePointer2, color: 'emerald' },
          { label: 'Ort. Oturum', value: '4dk 12sn', change: '+0.5%', up: true, icon: Clock, color: 'amber' },
          { label: 'Aktif Kullanıcı', value: '842', change: 'Şu an', up: true, icon: UserCheck, color: 'rose' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className={cn("p-3 rounded-2xl", `bg-${stat.color}-50 text-${stat.color}-600`)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className={cn(
                "flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-full",
                stat.up ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
              )}>
                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black text-zinc-900">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-zinc-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Ziyaretçi ve Sipariş Trendi</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Ziyaretler</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Siparişler</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={VISIT_DATA}>
                <defs>
                  <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#a1a1aa' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#a1a1aa' }} 
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="visits" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorVisits)" />
                <Area type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={3} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device Distribution */}
        <div className="bg-white p-8 rounded-[32px] border border-zinc-200 shadow-sm space-y-6">
          <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Cihaz Dağılımı</h3>
          <div className="h-[200px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DEVICE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {DEVICE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-zinc-900">65%</span>
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Mobil</span>
            </div>
          </div>
          <div className="space-y-3">
            {DEVICE_DATA.map((device, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: device.color }} />
                  <span className="text-xs font-bold text-zinc-600">{device.name}</span>
                </div>
                <span className="text-xs font-black text-zinc-900">%{device.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Behavior / Active Times */}
        <div className="bg-white p-8 rounded-[32px] border border-zinc-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Günlük Aktif Kullanıcılar</h3>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">24 Saatlik Görünüm</span>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={USER_BEHAVIOR}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#a1a1aa' }} 
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#f4f4f5' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="active" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Pages & Bounce Rate */}
        <div className="bg-white p-8 rounded-[32px] border border-zinc-200 shadow-sm space-y-6">
          <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">En Çok Ziyaret Edilen Sayfalar</h3>
          <div className="space-y-1">
            {TOP_PAGES.map((page, i) => (
              <div key={i} className="flex items-center justify-between p-4 hover:bg-zinc-50 rounded-2xl transition-colors group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-[10px] font-black text-zinc-400 group-hover:bg-white transition-colors">
                    0{i + 1}
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-zinc-900">{page.path}</p>
                    <div className="flex items-center gap-2">
                      <Globe className="w-3 h-3 text-zinc-300" />
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Görüntülenme: {page.views}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-zinc-900">{page.bounce}</p>
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Hemen Çıkma</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Real-time Activity Feed */}
      <div className="bg-white p-8 rounded-[32px] border border-zinc-200 shadow-sm space-y-6">
        <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Canlı Kullanıcı Akışı</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { user: 'Kullanıcı #4821', action: 'Sepete Ürün Ekledi', time: 'Az önce', location: 'İstanbul, TR' },
            { user: 'Kullanıcı #1290', action: 'Ödeme Sayfasına Geçti', time: '2 dk önce', location: 'Ankara, TR' },
            { user: 'Kullanıcı #9932', action: 'Yeni Üyelik Oluşturdu', time: '5 dk önce', location: 'İzmir, TR' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
              <div className="w-10 h-10 rounded-full bg-white border border-zinc-200 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-blue-500" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-black text-zinc-900">{item.user}</p>
                  <span className="text-[10px] font-bold text-zinc-400">{item.time}</span>
                </div>
                <p className="text-xs text-zinc-600">{item.action}</p>
                <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  <MapPin className="w-3 h-3" />
                  {item.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
