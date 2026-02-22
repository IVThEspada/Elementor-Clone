import React from 'react';
import { ClipboardList, Plus, MoreVertical, MessageSquare, Eye } from 'lucide-react';

import { Form } from '../types';

interface FormsListProps {
  forms: Form[];
  onEdit: (id: number) => void;
  onCreate: () => void;
}

export const FormsList = ({ forms, onEdit, onCreate }: FormsListProps) => {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-zinc-900 tracking-tight">Formlar</h2>
        <button 
          onClick={onCreate}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Yeni Form Oluştur
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {forms.map((form) => (
          <div key={form.id} className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm hover:shadow-md transition-all space-y-6 group">
            <div className="flex justify-between items-start">
              <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                <ClipboardList className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => onEdit(form.id)}
                  className="p-2 text-zinc-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="space-y-1 cursor-pointer" onClick={() => onEdit(form.id)}>
              <h3 className="font-bold text-zinc-900 group-hover:text-blue-600 transition-colors">{form.name}</h3>
              <p className="text-xs text-zinc-400">Son yanıt: {form.lastSubmission}</p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-zinc-50">
              <div className="flex items-center gap-2 text-zinc-500">
                <MessageSquare className="w-4 h-4" />
                <span className="text-sm font-bold">{form.submissions} Yanıt</span>
              </div>
              <button className="flex items-center gap-1 text-[10px] font-bold text-blue-600 uppercase tracking-widest hover:underline">
                <Eye className="w-3 h-3" /> Yanıtları Gör
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
