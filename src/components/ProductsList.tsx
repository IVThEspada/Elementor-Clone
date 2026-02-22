import React from 'react';
import { Package, Plus, Search, MoreVertical, Star, Tag } from 'lucide-react';

import { Product } from '../types';

interface ProductsListProps {
  products: Product[];
  onEdit: (id: number) => void;
  onCreate: () => void;
}

export const ProductsList = ({ products, onEdit, onCreate }: ProductsListProps) => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Ürünler</h2>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-zinc-200 rounded-xl text-sm font-bold text-zinc-600 hover:bg-zinc-50 transition-colors">
            Dışa Aktar
          </button>
          <button 
            onClick={onCreate}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Yeni Ürün Ekle
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Ürün ara..." 
              className="pl-10 pr-4 py-2 bg-zinc-50 border-transparent rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none w-64"
            />
          </div>
          <div className="flex gap-2">
            <select className="text-sm bg-zinc-50 border-none rounded-lg px-3 py-2 outline-none">
              <option>Tüm Kategoriler</option>
              <option>Elektronik</option>
              <option>Aksesuar</option>
            </select>
          </div>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
              <th className="px-6 py-4">Ürün</th>
              <th className="px-6 py-4">SKU</th>
              <th className="px-6 py-4">Fiyat</th>
              <th className="px-6 py-4">Stok</th>
              <th className="px-6 py-4">Kategori</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-zinc-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center">
                      <Package className="w-5 h-5 text-zinc-400" />
                    </div>
                    <div className="space-y-0.5">
                      <span 
                        onClick={() => onEdit(product.id)}
                        className="font-bold text-zinc-900 block hover:text-blue-600 cursor-pointer transition-colors"
                      >
                        {product.name}
                      </span>
                      <div className="flex items-center gap-1 text-amber-500">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-[10px] font-bold">{product.rating}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-zinc-500 font-mono">{product.sku}</td>
                <td className="px-6 py-4 text-sm font-black text-zinc-900">{product.price}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-emerald-500' : 'bg-red-500'}`} />
                    <span className={`text-sm font-bold ${product.stock === 0 ? 'text-red-600' : 'text-zinc-600'}`}>
                      {product.stock === 0 ? 'Stokta Yok' : `${product.stock} Adet`}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-xs text-zinc-500">
                    <Tag className="w-3 h-3" />
                    {product.category}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => onEdit(product.id)}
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
    </div>
  );
};
