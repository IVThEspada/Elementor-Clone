import React, { useState } from 'react';
import { 
  ChevronLeft, Save, Plus, Trash2, GripVertical, Settings2, 
  Type, Mail, Hash, AlignLeft, List, CheckSquare, Circle, Calendar as CalendarIcon,
  X, Check
} from 'lucide-react';
import { Form, FormField } from '../types';
import { cn } from '../lib/utils';
import { generateId } from '../utils';

interface FormEditorProps {
  form: Form;
  onSave: (updatedForm: Form) => void;
  onBack: () => void;
}

const FIELD_TYPES = [
  { type: 'text', label: 'Kısa Metin', icon: Type },
  { type: 'email', label: 'E-posta', icon: Mail },
  { type: 'number', label: 'Sayı', icon: Hash },
  { type: 'textarea', label: 'Uzun Metin', icon: AlignLeft },
  { type: 'select', label: 'Seçim Kutusu', icon: List },
  { type: 'checkbox', label: 'Onay Kutusu', icon: CheckSquare },
  { type: 'radio', label: 'Radyo Buton', icon: Circle },
  { type: 'date', label: 'Tarih', icon: CalendarIcon },
] as const;

export const FormEditor = ({ form, onSave, onBack }: FormEditorProps) => {
  const [editedForm, setEditedForm] = useState<Form>({ ...form });
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);

  const addField = (type: FormField['type']) => {
    const newField: FormField = {
      id: generateId(),
      type,
      label: `Yeni ${FIELD_TYPES.find(f => f.type === type)?.label}`,
      required: false,
      placeholder: type === 'text' || type === 'email' || type === 'number' || type === 'textarea' ? 'Buraya yazın...' : undefined,
      options: type === 'select' || type === 'radio' ? ['Seçenek 1', 'Seçenek 2'] : undefined,
    };
    setEditedForm(prev => ({
      ...prev,
      fields: [...prev.fields, newField]
    }));
    setSelectedFieldId(newField.id);
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setEditedForm(prev => ({
      ...prev,
      fields: prev.fields.map(f => f.id === id ? { ...f, ...updates } : f)
    }));
  };

  const removeField = (id: string) => {
    setEditedForm(prev => ({
      ...prev,
      fields: prev.fields.filter(f => f.id !== id)
    }));
    if (selectedFieldId === id) setSelectedFieldId(null);
  };

  const selectedField = editedForm.fields.find(f => f.id === selectedFieldId);

  return (
    <div className="flex flex-col h-full bg-zinc-50">
      {/* Header */}
      <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-6 shrink-0 z-20">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-500 transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="h-6 w-px bg-zinc-200" />
          <input 
            type="text" 
            value={editedForm.name}
            onChange={(e) => setEditedForm({ ...editedForm, name: e.target.value })}
            className="text-sm font-black text-zinc-900 uppercase tracking-widest bg-transparent border-none focus:ring-0 p-0 w-64"
          />
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onSave(editedForm)}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-95"
          >
            <Save className="w-4 h-4" />
            Formu Kaydet
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Field Types */}
        <aside className="w-64 bg-white border-r border-zinc-200 overflow-y-auto p-4 space-y-4 shrink-0">
          <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest px-2">Alan Ekle</h3>
          <div className="grid grid-cols-1 gap-2">
            {FIELD_TYPES.map(({ type, label, icon: Icon }) => (
              <button
                key={type}
                onClick={() => addField(type)}
                className="flex items-center gap-3 p-3 text-left rounded-xl border border-zinc-100 hover:border-blue-500 hover:bg-blue-50 group transition-all"
              >
                <div className="p-2 bg-zinc-50 rounded-lg text-zinc-400 group-hover:bg-white group-hover:text-blue-600 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-zinc-600 group-hover:text-blue-700">{label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Canvas - Form Preview */}
        <main className="flex-1 overflow-y-auto p-12 bg-zinc-50">
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm p-8 space-y-6">
              <div className="pb-6 border-b border-zinc-100">
                <h2 className="text-2xl font-black text-zinc-900 tracking-tight">{editedForm.name}</h2>
                <p className="text-sm text-zinc-500">Lütfen formu eksiksiz doldurun.</p>
              </div>

              <div className="space-y-6">
                {editedForm.fields.length === 0 ? (
                  <div className="py-12 border-2 border-dashed border-zinc-100 rounded-2xl flex flex-col items-center justify-center gap-3 text-zinc-300">
                    <Plus className="w-8 h-8" />
                    <p className="text-xs font-bold uppercase tracking-widest">Henüz alan eklenmedi</p>
                  </div>
                ) : (
                  editedForm.fields.map((field) => (
                    <div 
                      key={field.id}
                      onClick={() => setSelectedFieldId(field.id)}
                      className={cn(
                        "p-4 rounded-2xl border transition-all cursor-pointer relative group",
                        selectedFieldId === field.id 
                          ? "border-blue-500 bg-blue-50/30 ring-4 ring-blue-500/5" 
                          : "border-transparent hover:bg-zinc-50"
                      )}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-xs font-bold text-zinc-900">
                          {field.label}
                          {field.required && <span className="text-red-500 ml-1">*</span>}
                        </label>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={(e) => { e.stopPropagation(); removeField(field.id); }}
                            className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          <div className="p-1.5 text-zinc-300 cursor-grab">
                            <GripVertical className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>

                      {field.type === 'textarea' ? (
                        <div className="w-full h-24 bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2 text-sm text-zinc-400">
                          {field.placeholder}
                        </div>
                      ) : field.type === 'select' ? (
                        <div className="w-full h-10 bg-zinc-50 border border-zinc-200 rounded-xl px-4 flex items-center justify-between text-sm text-zinc-400">
                          <span>Seçiniz...</span>
                          <List className="w-4 h-4" />
                        </div>
                      ) : field.type === 'checkbox' || field.type === 'radio' ? (
                        <div className="space-y-2">
                          {field.options?.map((opt, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div className={cn(
                                "w-4 h-4 border border-zinc-300 bg-white",
                                field.type === 'checkbox' ? "rounded" : "rounded-full"
                              )} />
                              <span className="text-xs text-zinc-600">{opt}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="w-full h-10 bg-zinc-50 border border-zinc-200 rounded-xl px-4 flex items-center text-sm text-zinc-400">
                          {field.placeholder}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              <button className="w-full py-3 bg-zinc-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-zinc-800 transition-all shadow-xl">
                Gönder
              </button>
            </div>
          </div>
        </main>

        {/* Right Sidebar - Field Properties */}
        <aside className="w-80 bg-white border-l border-zinc-200 overflow-y-auto shrink-0">
          {selectedField ? (
            <div className="p-6 space-y-8">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                <div className="flex items-center gap-2">
                  <Settings2 className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-black text-zinc-900 uppercase tracking-widest">Alan Ayarları</h3>
                </div>
                <button onClick={() => setSelectedFieldId(null)} className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-400">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Etiket</label>
                  <input 
                    type="text" 
                    value={selectedField.label}
                    onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                    className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                  />
                </div>

                {(selectedField.type === 'text' || selectedField.type === 'email' || selectedField.type === 'number' || selectedField.type === 'textarea') && (
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Yer Tutucu (Placeholder)</label>
                    <input 
                      type="text" 
                      value={selectedField.placeholder || ''}
                      onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })}
                      className="w-full px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                    />
                  </div>
                )}

                {(selectedField.type === 'select' || selectedField.type === 'radio') && (
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Seçenekler</label>
                    <div className="space-y-2">
                      {selectedField.options?.map((opt, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <input 
                            type="text" 
                            value={opt}
                            onChange={(e) => {
                              const newOpts = [...(selectedField.options || [])];
                              newOpts[i] = e.target.value;
                              updateField(selectedField.id, { options: newOpts });
                            }}
                            className="flex-1 px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-blue-500/20"
                          />
                          <button 
                            onClick={() => {
                              const newOpts = selectedField.options?.filter((_, idx) => idx !== i);
                              updateField(selectedField.id, { options: newOpts });
                            }}
                            className="p-1.5 text-zinc-300 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                      <button 
                        onClick={() => updateField(selectedField.id, { options: [...(selectedField.options || []), `Seçenek ${selectedField.options?.length || 0 + 1}`] })}
                        className="w-full py-2 border-2 border-dashed border-zinc-100 rounded-xl text-[10px] font-bold text-zinc-400 hover:border-blue-200 hover:text-blue-500 transition-all"
                      >
                        + Seçenek Ekle
                      </button>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-zinc-100">
                  <label className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100 cursor-pointer group">
                    <div className="space-y-0.5">
                      <span className="text-xs font-bold text-zinc-900">Zorunlu Alan</span>
                      <p className="text-[10px] text-zinc-400">Bu alan doldurulmadan form gönderilemez.</p>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedField.required}
                        onChange={(e) => updateField(selectedField.id, { required: e.target.checked })}
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="p-4 bg-zinc-50 rounded-full text-zinc-200">
                <Settings2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-zinc-900 uppercase tracking-widest">Alan Seçilmedi</p>
                <p className="text-[10px] text-zinc-500">Düzenlemek için form üzerindeki bir alana tıklayın.</p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
