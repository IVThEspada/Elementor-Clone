import React from 'react';
import { 
  Layout, Plus, Search, MoreVertical, 
  FileCode, PanelTop, PanelBottom, Layers, FileText,
  Edit3, Trash2, ExternalLink, Clock
} from 'lucide-react';
import { Template } from '../types';
import { cn } from '../lib/utils';

interface TemplatesListProps {
  templates: Template[];
  onEdit: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
}

export const TemplatesList = ({ templates, onEdit, onCreate, onDelete }: TemplatesListProps) => {
  const getIcon = (type: Template['type']) => {
    switch (type) {
      case 'header': return PanelTop;
      case 'footer': return PanelBottom;
      case 'section': return Layers;
      case 'single': return FileText;
      case 'archive': return FileCode;
      default: return Layout;
    }
  };

  const getTypeLabel = (type: Template['type']) => {
    switch (type) {
      case 'header': return 'Üst Bilgi';
      case 'footer': return 'Alt Bilgi';
      case 'section': return 'Bölüm';
      case 'single': return 'Tekil Sayfa';
      case 'archive': return 'Arşiv';
      default: return type;
    }
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Şablonlar ve Bileşenler</h2>
          <p className="text-sm text-zinc-500">Siteniz için tekrar kullanılabilir bileşenler ve tema şablonları tasarlayın.</p>
        </div>
        <button 
          onClick={onCreate}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95"
        >
          <Plus className="w-4 h-4" />
          Yeni Şablon Ekle
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template) => {
          const Icon = getIcon(template.type);
          return (
            <div key={template.id} className="bg-white rounded-[32px] border border-zinc-200 shadow-sm hover:shadow-xl hover:shadow-zinc-200/50 transition-all group flex flex-col overflow-hidden">
              <div className="p-8 flex-1 space-y-6">
                <div className="flex items-start justify-between">
                  <div className={cn(
                    "p-4 rounded-2xl",
                    template.type === 'header' ? "bg-blue-50 text-blue-600" :
                    template.type === 'footer' ? "bg-zinc-900 text-white" :
                    template.type === 'section' ? "bg-emerald-50 text-emerald-600" :
                    "bg-zinc-50 text-zinc-600"
                  )}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => onEdit(template.id)}
                      className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onDelete(template.id)}
                      className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{getTypeLabel(template.type)}</span>
                  </div>
                  <h3 className="text-lg font-black text-zinc-900 leading-tight group-hover:text-blue-600 transition-colors">{template.title}</h3>
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                    <Clock className="w-3.5 h-3.5" />
                    {template.updatedAt}
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                    <Layers className="w-3.5 h-3.5" />
                    {template.widgets.length} Widget
                  </div>
                </div>
              </div>

              <div className="px-8 py-4 bg-zinc-50 border-t border-zinc-100 flex items-center justify-between">
                <button 
                  onClick={() => onEdit(template.id)}
                  className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-blue-700 transition-colors flex items-center gap-1.5"
                >
                  Düzenle <ExternalLink className="w-3 h-3" />
                </button>
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-zinc-200" />
                  ))}
                </div>
              </div>
            </div>
          );
        })}

        {/* Empty State / Add New Card */}
        <button 
          onClick={onCreate}
          className="bg-zinc-50 rounded-[32px] border-2 border-dashed border-zinc-200 p-8 flex flex-col items-center justify-center gap-4 hover:bg-white hover:border-blue-400 hover:shadow-xl hover:shadow-blue-100 transition-all group min-h-[280px]"
        >
          <div className="p-4 rounded-2xl bg-white text-zinc-300 group-hover:text-blue-500 shadow-sm transition-colors">
            <Plus className="w-8 h-8" />
          </div>
          <div className="text-center">
            <p className="text-sm font-black text-zinc-900 uppercase tracking-widest">Yeni Şablon Tasarla</p>
            <p className="text-xs text-zinc-400 font-bold mt-1">Sürükle bırak ile bileşen oluşturun</p>
          </div>
        </button>
      </div>
    </div>
  );
};
