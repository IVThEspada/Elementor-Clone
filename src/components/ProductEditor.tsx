import React, { useState } from 'react';
import { 
  X, Save, Package, Tag, Star, BarChart3, 
  Image as ImageIcon, Info, DollarSign, Box
} from 'lucide-react';
import { Product } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface ProductEditorProps {
  product: Product;
  onSave: (updatedProduct: Product) => void;
  onClose: () => void;
}

export const ProductEditor = ({ product, onSave, onClose }: ProductEditorProps) => {
  const [editedProduct, setEditedProduct] = useState<Product>({ ...product });

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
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
        className="relative w-full max-w-5xl max-h-full bg-zinc-50 rounded-[32px] shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <header className="h-20 bg-white border-b border-zinc-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-black text-zinc-900 uppercase tracking-widest">Ürün Düzenle</h2>
              <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider">ID: #{product.id}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={onClose}
              className="px-6 py-2 text-zinc-500 hover:text-zinc-900 text-xs font-black uppercase tracking-widest transition-colors"
            >
              İptal
            </button>
            <button 
              onClick={() => onSave(editedProduct)}
              className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95"
            >
              <Save className="w-4 h-4" />
              Değişiklikleri Kaydet
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Basic Info */}
              <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Ürün Adı</label>
                  <input 
                    type="text" 
                    value={editedProduct.name}
                    onChange={(e) => setEditedProduct({ ...editedProduct, name: e.target.value })}
                    className="w-full text-2xl font-black text-zinc-900 border-none focus:ring-0 bg-zinc-50 rounded-2xl p-4"
                    placeholder="Ürün adını girin..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Açıklama</label>
                  <textarea 
                    value={editedProduct.description || ''}
                    onChange={(e) => setEditedProduct({ ...editedProduct, description: e.target.value })}
                    className="w-full h-48 bg-zinc-50 border-none focus:ring-0 rounded-2xl p-4 text-sm text-zinc-600 leading-relaxed resize-none"
                    placeholder="Ürün açıklamasını buraya yazın..."
                  />
                </div>
              </div>

              {/* Inventory & Pricing */}
              <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm p-8">
                <div className="flex items-center gap-2 mb-6 text-zinc-900">
                  <BarChart3 className="w-4 h-4" />
                  <h3 className="text-[10px] font-black uppercase tracking-widest">Envanter ve Fiyatlandırma</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Fiyat (₺)</label>
                    <div className="relative">
                      <DollarSign className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                      <input 
                        type="text" 
                        value={editedProduct.price}
                        onChange={(e) => setEditedProduct({ ...editedProduct, price: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Stok Adedi</label>
                    <div className="relative">
                      <Box className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                      <input 
                        type="number" 
                        value={editedProduct.stock}
                        onChange={(e) => setEditedProduct({ ...editedProduct, stock: parseInt(e.target.value) || 0 })}
                        className="w-full pl-10 pr-4 py-3 bg-zinc-50 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">SKU</label>
                    <input 
                      type="text" 
                      value={editedProduct.sku}
                      onChange={(e) => setEditedProduct({ ...editedProduct, sku: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-50 border-none rounded-xl text-sm font-mono focus:ring-2 focus:ring-blue-500/20 outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Kategori</label>
                    <select 
                      value={editedProduct.category}
                      onChange={(e) => setEditedProduct({ ...editedProduct, category: e.target.value })}
                      className="w-full px-4 py-3 bg-zinc-50 border-none rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none cursor-pointer"
                    >
                      <option value="Elektronik">Elektronik</option>
                      <option value="Aksesuar">Aksesuar</option>
                      <option value="Giyim">Giyim</option>
                      <option value="Ev & Yaşam">Ev & Yaşam</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Product Image */}
              <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-2 text-zinc-900">
                  <ImageIcon className="w-4 h-4" />
                  <h3 className="text-[10px] font-black uppercase tracking-widest">Ürün Görseli</h3>
                </div>
                <div className="aspect-square bg-zinc-50 border-2 border-dashed border-zinc-100 rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-zinc-100 transition-all group">
                  <ImageIcon className="w-8 h-8 text-zinc-200 group-hover:text-blue-400 transition-colors" />
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Görsel Yükle</span>
                </div>
              </div>

              {/* Stats */}
              <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-2 text-zinc-900">
                  <Info className="w-4 h-4" />
                  <h3 className="text-[10px] font-black uppercase tracking-widest">Ürün Bilgileri</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-zinc-50 rounded-xl">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Puan</span>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-xs font-black">{editedProduct.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-zinc-50 rounded-xl">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Durum</span>
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-black uppercase",
                      editedProduct.stock > 0 ? "bg-emerald-100 text-emerald-600" : "bg-red-100 text-red-600"
                    )}>
                      {editedProduct.stock > 0 ? 'Satışta' : 'Stokta Yok'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
