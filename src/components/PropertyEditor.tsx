import React, { useState } from 'react';
import { Widget } from '../types';
import { WIDGET_NAMES, PROPERTY_LABELS } from '../constants';
import { 
  X, Trash2, Grid, ArrowRight, ArrowDown, AlignLeft, AlignCenter, AlignRight, AlignJustify, GripVertical, GripHorizontal,
  Layout, MoveVertical, Type as TypeIcon, FileText, Image as ImageIcon, MousePointer2, Settings, 
  Video, MapPin, CreditCard, ClipboardList, Search, Rss, Menu, Repeat, 
  Images, Tag, List, Megaphone, Film, PlayCircle, PanelRight, Clock, Share2, 
  Quote, Monitor, Users, Star, ShoppingBag, Package, ChevronRight, ShoppingCart, Box, Info,
  Maximize, Minimize, ArrowLeft, ArrowUp, Eye, EyeOff, MonitorSmartphone, Tablet, Smartphone, Layers, Palette
} from 'lucide-react';
import { cn } from '../lib/utils';

interface PropertyEditorProps {
  selectedWidget: Widget | null;
  onUpdate: (id: string, props: any) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

type EditorTab = 'layout' | 'style' | 'advanced';

export const PropertyEditor = ({ selectedWidget, onUpdate, onDelete, onClose }: PropertyEditorProps) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('layout');

  if (!selectedWidget) return null;

  const handleChange = (key: string, value: any) => {
    onUpdate(selectedWidget.id, { ...selectedWidget.props, [key]: value });
  };

  const renderAdvancedTab = () => {
    const { props } = selectedWidget;
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-2 duration-200">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Dış Boşluk (Margin)</label>
            <input type="text" value={props.margin || '0px'} onChange={(e) => handleChange('margin', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">İç Boşluk (Padding)</label>
            <input type="text" value={props.padding || '0px'} onChange={(e) => handleChange('padding', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Z-Index</label>
            <input type="number" value={props.zIndex || 1} onChange={(e) => handleChange('zIndex', parseInt(e.target.value))} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Sıra (Order)</label>
            <input type="number" value={props.order || 0} onChange={(e) => handleChange('order', parseInt(e.target.value))} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Konum (Position)</label>
          <select value={props.position || 'static'} onChange={(e) => handleChange('position', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all appearance-none">
            <option value="static">Varsayılan (Static)</option>
            <option value="relative">Göreceli (Relative)</option>
            <option value="absolute">Mutlak (Absolute)</option>
            <option value="fixed">Sabit (Fixed)</option>
            <option value="sticky">Yapışkan (Sticky)</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Hizala (Align Self)</label>
          <select value={props.alignSelf || 'auto'} onChange={(e) => handleChange('alignSelf', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all appearance-none">
            <option value="auto">Otomatik</option>
            <option value="flex-start">Başlangıç</option>
            <option value="center">Orta</option>
            <option value="flex-end">Bitiş</option>
            <option value="stretch">Uzat</option>
          </select>
        </div>

        <div className="space-y-4 pt-4 border-t border-zinc-100">
          <h4 className="text-[10px] font-black text-zinc-900 uppercase tracking-widest">Görünürlük (Responsive)</h4>
          <div className="space-y-2">
            {[
              { id: 'responsiveDesktop', label: 'Masaüstü', icon: MonitorSmartphone },
              { id: 'responsiveTablet', label: 'Tablet', icon: Tablet },
              { id: 'responsiveMobile', label: 'Mobil', icon: Smartphone },
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-zinc-50 rounded-xl border border-zinc-100">
                <div className="flex items-center gap-3">
                  <item.icon className="w-4 h-4 text-zinc-400" />
                  <span className="text-xs font-bold text-zinc-700">{item.label}</span>
                </div>
                <button 
                  onClick={() => handleChange(item.id, !props[item.id])}
                  className={cn(
                    "p-1.5 rounded-lg transition-all",
                    props[item.id] !== false ? "bg-blue-600 text-white" : "bg-zinc-200 text-zinc-400"
                  )}
                >
                  {props[item.id] !== false ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-zinc-100">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Widget ID</label>
            <input type="text" value={props.cssId || ''} onChange={(e) => handleChange('cssId', e.target.value)} placeholder="Örn: my-widget" className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">CSS Sınıfı</label>
            <input type="text" value={props.cssClass || ''} onChange={(e) => handleChange('cssClass', e.target.value)} placeholder="Örn: custom-style" className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
        </div>
      </div>
    );
  };

  const renderSectionLayout = () => {
    const { props } = selectedWidget;
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-2 duration-200">
        {/* Content Width */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">İçerik Genişliği</label>
          <div className="flex bg-zinc-100 p-1 rounded-lg">
            <button
              onClick={() => handleChange('contentWidth', 'boxed')}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-xs font-bold transition-all",
                props.contentWidth === 'boxed' || !props.contentWidth ? "bg-white text-blue-600 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
              )}
            >
              <Minimize className="w-3.5 h-3.5" />
              Sınırlı
            </button>
            <button
              onClick={() => handleChange('contentWidth', 'full')}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-xs font-bold transition-all",
                props.contentWidth === 'full' ? "bg-white text-blue-600 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
              )}
            >
              <Maximize className="w-3.5 h-3.5" />
              Tam Genişlik
            </button>
          </div>
        </div>

        {/* Manual Width/Height */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Genişlik</label>
            <input type="text" value={props.width || '100%'} onChange={(e) => handleChange('width', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Yükseklik</label>
            <input type="text" value={props.height || 'auto'} onChange={(e) => handleChange('height', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
        </div>

        {/* Flex Direction */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">İçerik Yönü</label>
          <div className="grid grid-cols-4 gap-1 bg-zinc-100 p-1 rounded-lg">
            {[
              { val: 'row', icon: ArrowRight, label: 'Sağ' },
              { val: 'row-reverse', icon: ArrowLeft, label: 'Sol' },
              { val: 'column', icon: ArrowDown, label: 'Aşağı' },
              { val: 'column-reverse', icon: ArrowUp, label: 'Yukarı' },
            ].map(({ val, icon: Icon, label }) => (
              <button
                key={val}
                onClick={() => handleChange('flexDirection', val)}
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-md transition-all gap-1",
                  props.flexDirection === val ? "bg-white text-blue-600 shadow-sm" : "text-zinc-400 hover:text-zinc-600"
                )}
                title={label}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        {/* Justify Content */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">İçeriği Hizala (Justify)</label>
          <div className="grid grid-cols-5 gap-1 bg-zinc-100 p-1 rounded-lg">
            {[
              { val: 'flex-start', icon: AlignLeft },
              { val: 'center', icon: AlignCenter },
              { val: 'flex-end', icon: AlignRight },
              { val: 'space-between', icon: AlignJustify },
              { val: 'space-around', icon: AlignJustify },
            ].map(({ val, icon: Icon }) => (
              <button
                key={val}
                onClick={() => handleChange('justifyContent', val)}
                className={cn(
                  "flex items-center justify-center p-2 rounded-md transition-all",
                  props.justifyContent === val ? "bg-white text-blue-600 shadow-sm" : "text-zinc-400 hover:text-zinc-600"
                )}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        {/* Align Items */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Öğeleri Hizala (Align)</label>
          <div className="grid grid-cols-4 gap-1 bg-zinc-100 p-1 rounded-lg">
            {[
              { val: 'flex-start', icon: AlignLeft },
              { val: 'center', icon: AlignCenter },
              { val: 'flex-end', icon: AlignRight },
              { val: 'stretch', icon: AlignJustify },
            ].map(({ val, icon: Icon }) => (
              <button
                key={val}
                onClick={() => handleChange('alignItems', val)}
                className={cn(
                  "flex items-center justify-center p-2 rounded-md transition-all",
                  props.alignItems === val ? "bg-white text-blue-600 shadow-sm" : "text-zinc-400 hover:text-zinc-600"
                )}
              >
                <Icon className="w-4 h-4 rotate-90" />
              </button>
            ))}
          </div>
        </div>

        {/* Gaps */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Yatay Boşluk</label>
            <input type="text" value={props.columnGap || '20px'} onChange={(e) => handleChange('columnGap', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Dikey Boşluk</label>
            <input type="text" value={props.rowGap || '20px'} onChange={(e) => handleChange('rowGap', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
        </div>

        {/* Overflow & HTML Tag */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Taşma (Overflow)</label>
            <select value={props.overflow || 'visible'} onChange={(e) => handleChange('overflow', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all appearance-none">
              <option value="visible">Görünür</option>
              <option value="hidden">Gizli</option>
              <option value="auto">Otomatik</option>
              <option value="scroll">Kaydırılabilir</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">HTML Etiketi</label>
            <select value={props.htmlTag || 'section'} onChange={(e) => handleChange('htmlTag', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all appearance-none">
              <option value="section">section</option>
              <option value="div">div</option>
              <option value="header">header</option>
              <option value="footer">footer</option>
              <option value="main">main</option>
              <option value="article">article</option>
              <option value="aside">aside</option>
            </select>
          </div>
        </div>
      </div>
    );
  };

  const renderSectionStyle = () => {
    const { props } = selectedWidget;
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-2 duration-200">
        {/* Background Type */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Arka Plan Türü</label>
          <div className="grid grid-cols-4 gap-1 bg-zinc-100 p-1 rounded-lg">
            {[
              { val: 'classic', icon: Box, label: 'Renk' },
              { val: 'gradient', icon: Layers, label: 'Gradyan' },
              { val: 'video', icon: Video, label: 'Video' },
              { val: 'image', icon: ImageIcon, label: 'Resim' },
            ].map(({ val, icon: Icon, label }) => (
              <button
                key={val}
                onClick={() => handleChange('backgroundType', val)}
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-md transition-all gap-1",
                  props.backgroundType === val || (!props.backgroundType && val === 'classic') ? "bg-white text-blue-600 shadow-sm" : "text-zinc-400 hover:text-zinc-600"
                )}
                title={label}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        {/* Background Specific Settings */}
        {props.backgroundType === 'classic' || !props.backgroundType ? (
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Arka Plan Rengi</label>
            <div className="flex gap-2">
              <input type="color" value={props.backgroundColor === 'transparent' ? '#ffffff' : props.backgroundColor} onChange={(e) => handleChange('backgroundColor', e.target.value)} className="w-10 h-10 rounded-lg border-2 border-white shadow-sm cursor-pointer" />
              <input type="text" value={props.backgroundColor} onChange={(e) => handleChange('backgroundColor', e.target.value)} className="flex-1 px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
            </div>
          </div>
        ) : props.backgroundType === 'gradient' ? (
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Gradyan Değeri</label>
            <input type="text" value={props.backgroundGradient || ''} onChange={(e) => handleChange('backgroundGradient', e.target.value)} placeholder="linear-gradient(to right, #ff0000, #00ff00)" className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
        ) : props.backgroundType === 'video' ? (
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Video URL</label>
            <input type="text" value={props.backgroundVideo || ''} onChange={(e) => handleChange('backgroundVideo', e.target.value)} placeholder="YouTube veya MP4 linki" className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
        ) : (
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Görsel URL</label>
            <input type="text" value={props.backgroundImage || ''} onChange={(e) => handleChange('backgroundImage', e.target.value)} placeholder="https://..." className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
        )}

        {/* Hover State */}
        <div className="space-y-1.5 pt-4 border-t border-zinc-100">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Üzerine Gelince Renk (Hover)</label>
          <div className="flex gap-2">
            <input type="color" value={props.hoverBackgroundColor || '#ffffff'} onChange={(e) => handleChange('hoverBackgroundColor', e.target.value)} className="w-10 h-10 rounded-lg border-2 border-white shadow-sm cursor-pointer" />
            <input type="text" value={props.hoverBackgroundColor || ''} onChange={(e) => handleChange('hoverBackgroundColor', e.target.value)} placeholder="transparent" className="flex-1 px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
          </div>
        </div>

        {/* Border Settings */}
        <div className="space-y-4 pt-4 border-t border-zinc-100">
          <h4 className="text-[10px] font-black text-zinc-900 uppercase tracking-widest">Kenarlık (Border)</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Tür</label>
              <select value={props.borderType || 'none'} onChange={(e) => handleChange('borderType', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all appearance-none">
                <option value="none">Yok</option>
                <option value="solid">Düz</option>
                <option value="dashed">Kesikli</option>
                <option value="dotted">Noktalı</option>
                <option value="double">Çift</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Genişlik</label>
              <input type="text" value={props.borderWidth || '0px'} onChange={(e) => handleChange('borderWidth', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Renk</label>
              <input type="color" value={props.borderColor || '#000000'} onChange={(e) => handleChange('borderColor', e.target.value)} className="w-full h-9 rounded-lg border-2 border-white shadow-sm cursor-pointer" />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Yuvarlaklık</label>
              <input type="text" value={props.borderRadius || '0px'} onChange={(e) => handleChange('borderRadius', e.target.value)} className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
            </div>
          </div>
        </div>

        {/* Box Shadow */}
        <div className="space-y-1.5 pt-4 border-t border-zinc-100">
          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Kutu Gölgesi (Box Shadow)</label>
          <input type="text" value={props.boxShadow || 'none'} onChange={(e) => handleChange('boxShadow', e.target.value)} placeholder="0px 10px 30px rgba(0,0,0,0.1)" className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all" />
        </div>
      </div>
    );
  };

  const renderDefaultLayout = () => {
    return (
      <div className="space-y-5 animate-in fade-in slide-in-from-right-2 duration-200">
        {Object.entries(selectedWidget.props).map(([key, value]) => {
          if (key === 'children' || [
            'margin', 'padding', 'alignSelf', 'order', 'position', 'zIndex', 'cssId', 'cssClass', 
            'responsiveDesktop', 'responsiveTablet', 'responsiveMobile'
          ].includes(key)) return null;
          
          return (
            <div key={key} className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">
                {PROPERTY_LABELS[key] || key.replace(/([A-Z])/g, ' $1')}
              </label>
              
              {typeof value === 'string' && (value.startsWith('#') || key.toLowerCase().includes('color')) ? (
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={value.startsWith('#') ? value : '#000000'}
                    onChange={(e) => handleChange(key, e.target.value)}
                    className="w-10 h-10 rounded-lg border-2 border-white shadow-sm cursor-pointer"
                  />
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => handleChange(key, e.target.value)}
                    className="flex-1 px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  />
                </div>
              ) : typeof value === 'string' && key === 'content' ? (
                <textarea
                  value={value}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none min-h-[100px] transition-all"
                />
              ) : (
                <input
                  type="text"
                  value={value as string}
                  onChange={(e) => handleChange(key, e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-80 h-full bg-white border-l border-zinc-200 flex flex-col shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-zinc-200 flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
            <SettingsIcon type={selectedWidget.type} />
          </div>
          <div>
            <h3 className="font-bold text-zinc-900 text-sm capitalize">{WIDGET_NAMES[selectedWidget.type] || selectedWidget.type}</h3>
            <p className="text-[10px] text-zinc-400 font-medium uppercase tracking-tighter">ID: {selectedWidget.id.slice(0, 8)}</p>
          </div>
        </div>
        <button onClick={onClose} className="p-1.5 hover:bg-zinc-100 rounded-lg transition-colors text-zinc-400">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-zinc-50 border-b border-zinc-200 p-1 shrink-0">
        {[
          { id: 'layout', label: 'Yerleşim', icon: Layout },
          { id: 'style', label: 'Biçem', icon: Palette },
          { id: 'advanced', label: 'Gelişmiş', icon: Settings },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as EditorTab)}
            className={cn(
              "flex-1 flex flex-col items-center gap-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all",
              activeTab === tab.id ? "bg-white text-blue-600 shadow-sm" : "text-zinc-400 hover:text-zinc-600"
            )}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
        {activeTab === 'layout' && (
          selectedWidget.type === 'section' ? renderSectionLayout() : renderDefaultLayout()
        )}
        {activeTab === 'style' && (
          selectedWidget.type === 'section' ? renderSectionStyle() : (
            <div className="flex flex-col items-center justify-center h-full text-zinc-400 space-y-2 py-12">
              <Palette className="w-8 h-8 opacity-20" />
              <p className="text-[10px] font-bold uppercase tracking-widest">Bu widget için stil ayarı yok</p>
            </div>
          )
        )}
        {activeTab === 'advanced' && renderAdvancedTab()}
      </div>

      {/* Footer */}
      <div className="p-5 border-t border-zinc-100 bg-zinc-50/50 shrink-0">
        <button
          onClick={() => onDelete(selectedWidget.id)}
          className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl transition-all font-bold text-xs uppercase tracking-wider shadow-sm shadow-red-100"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Widget'ı Sil
        </button>
      </div>
    </div>
  );
};

const SettingsIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'section': return <Layout className="w-4 h-4" />;
    case 'column': return <MoveVertical className="w-4 h-4" />;
    case 'heading': return <TypeIcon className="w-4 h-4" />;
    case 'text': return <FileText className="w-4 h-4" />;
    case 'image': return <ImageIcon className="w-4 h-4" />;
    case 'button': return <MousePointer2 className="w-4 h-4" />;
    case 'video': return <Video className="w-4 h-4" />;
    case 'google_maps': return <MapPin className="w-4 h-4" />;
    case 'icon_card': return <CreditCard className="w-4 h-4" />;
    case 'form': return <ClipboardList className="w-4 h-4" />;
    case 'search': return <Search className="w-4 h-4" />;
    case 'blog_posts': return <Rss className="w-4 h-4" />;
    case 'menu': return <Menu className="w-4 h-4" />;
    case 'loop_grid': return <Grid className="w-4 h-4" />;
    case 'loop_carousel': return <Repeat className="w-4 h-4" />;
    case 'gallery': return <Images className="w-4 h-4" />;
    case 'price_card': return <Tag className="w-4 h-4" />;
    case 'price_list': return <List className="w-4 h-4" />;
    case 'cta': return <Megaphone className="w-4 h-4" />;
    case 'media_carousel': return <Film className="w-4 h-4" />;
    case 'carousel': return <PlayCircle className="w-4 h-4" />;
    case 'off_canvas': return <PanelRight className="w-4 h-4" />;
    case 'countdown': return <Clock className="w-4 h-4" />;
    case 'share_buttons': return <Share2 className="w-4 h-4" />;
    case 'blockquote': return <Quote className="w-4 h-4" />;
    case 'slides': return <Monitor className="w-4 h-4" />;
    case 'testimonial_carousel': return <Users className="w-4 h-4" />;
    case 'reviews': return <Star className="w-4 h-4" />;
    case 'tabs': return <List className="w-4 h-4" />;
    case 'accordion': return <List className="w-4 h-4" />;
    case 'image_box': return <ImageIcon className="w-4 h-4" />;
    case 'icon_box': return <Star className="w-4 h-4" />;
    case 'image_carousel': return <Repeat className="w-4 h-4" />;
    case 'basic_gallery': return <Images className="w-4 h-4" />;
    case 'icon_list': return <List className="w-4 h-4" />;
    case 'counter': return <Clock className="w-4 h-4" />;
    case 'progress_bar': return <MoveVertical className="w-4 h-4" />;
    case 'testimonial': return <Users className="w-4 h-4" />;
    case 'social_icons': return <Share2 className="w-4 h-4" />;
    case 'alert': return <Megaphone className="w-4 h-4" />;
    case 'shortcode': return <TypeIcon className="w-4 h-4" />;
    case 'html': return <TypeIcon className="w-4 h-4" />;
    case 'sidebar': return <PanelRight className="w-4 h-4" />;
    case 'rating': return <Star className="w-4 h-4" />;
    case 'menu_cart': return <ShoppingBag className="w-4 h-4" />;
    case 'archive_products': return <Package className="w-4 h-4" />;
    case 'archive_description': return <FileText className="w-4 h-4" />;
    case 'products': return <Grid className="w-4 h-4" />;
    case 'breadcrumbs': return <ChevronRight className="w-4 h-4" />;
    case 'custom_add_to_cart': return <ShoppingCart className="w-4 h-4" />;
    case 'product_pages': return <FileText className="w-4 h-4" />;
    case 'product_categories': return <List className="w-4 h-4" />;
    case 'product_title': return <TypeIcon className="w-4 h-4" />;
    case 'product_images': return <Images className="w-4 h-4" />;
    case 'product_price': return <Tag className="w-4 h-4" />;
    case 'product_add_to_cart': return <ShoppingCart className="w-4 h-4" />;
    case 'product_rating': return <Star className="w-4 h-4" />;
    case 'product_stock': return <Box className="w-4 h-4" />;
    case 'product_meta': return <Info className="w-4 h-4" />;
    case 'product_short_description': return <FileText className="w-4 h-4" />;
    case 'product_data_tabs': return <List className="w-4 h-4" />;
    case 'additional_information': return <Info className="w-4 h-4" />;
    case 'product_related': return <Package className="w-4 h-4" />;
    case 'upsells': return <Package className="w-4 h-4" />;
    case 'checkout': return <CreditCard className="w-4 h-4" />;
    case 'cart': return <ShoppingCart className="w-4 h-4" />;
    case 'my_account': return <Users className="w-4 h-4" />;
    case 'purchase_summary': return <ClipboardList className="w-4 h-4" />;
    case 'notices': return <Megaphone className="w-4 h-4" />;
    default: return <Settings className="w-4 h-4" />;
  }
};

const ColorPicker = ({ color, onChange }: { color: string, onChange: (c: string) => void }) => {
  const colors = [
    '#000000', '#ffffff', '#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e',
    '#71717a', '#a1a1aa', '#d4d4d8', '#e4e4e7', '#f4f4f5'
  ];

  return (
    <div className="flex flex-wrap gap-1.5 p-2 bg-zinc-50 border border-zinc-200 rounded-lg">
      {colors.map((c) => (
        <button
          key={c}
          onClick={() => onChange(c)}
          className={cn(
            "w-6 h-6 rounded-md border border-zinc-200 transition-transform hover:scale-110 active:scale-95",
            color === c && "ring-2 ring-blue-500 ring-offset-1"
          )}
          style={{ backgroundColor: c }}
        />
      ))}
      <input
        type="color"
        value={color || '#ffffff'}
        onChange={(e) => onChange(e.target.value)}
        className="w-6 h-6 p-0 border-0 bg-transparent cursor-pointer"
      />
    </div>
  );
};
