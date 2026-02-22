import React, { useState, useEffect } from 'react';
import {
  DndContext,
  DragOverlay,
  rectIntersection,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverEvent,
  defaultDropAnimationSideEffects,
  useDroppable,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Sidebar } from './components/Sidebar';
import { PropertyEditor } from './components/PropertyEditor';
import { SortableWidget } from './components/SortableWidget';
import { Dashboard } from './components/Dashboard';
import { UsersList } from './components/UsersList';
import { UserEditor } from './components/UserEditor';
import { Settings as SettingsView } from './components/Settings';
import { Profile } from './components/Profile';
import { PostsList } from './components/PostsList';
import { PostSettingsSidebar } from './components/PostSettingsSidebar';
import { PageSettingsSidebar } from './components/PageSettingsSidebar';
import { EditorSEOSettings } from './components/EditorSEOSettings';
import { MediaLibrary } from './components/MediaLibrary';
import { CommentsList } from './components/CommentsList';
import { FormsList } from './components/FormsList';
import { FormEditor } from './components/FormEditor';
import { ProductsList } from './components/ProductsList';
import { ProductEditor } from './components/ProductEditor';
import { ShippingSettings } from './components/ShippingSettings';
import { CouponsList } from './components/CouponsList';
import { Analytics } from './components/Analytics';
import { ThemesList } from './components/ThemesList';
import { TemplatesList } from './components/TemplatesList';
import { PluginsList } from './components/PluginsList';
import { PluginSettingsPage } from './components/PluginSettingsPage';
import { Widget, WidgetType, Page, Post, Form, Product, User, Template, View, AdminTab } from './types';
import { WIDGET_DEFAULTS, AVAILABLE_WIDGETS } from './constants';
import { generateId, updateWidgetInTree, removeWidgetFromTree, findWidgetById, insertWidgetIntoTree, isChildOf, moveWidgetInTree } from './utils';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Save, Play, Eye, Layout, FileText, Settings, Users, Edit3, Trash2, 
  ExternalLink, Search, Bell, Menu, FileEdit, Image as ImageIcon, 
  MessageSquare, ClipboardList, ShoppingCart, Package, Palette, 
  Puzzle, Globe, BarChart3, ShieldCheck, Database, Zap, Languages,
  ChevronRight, Truck, Ticket
} from 'lucide-react';
import { cn } from './lib/utils';

const INITIAL_PAGES: Page[] = [
  {
    id: 'page-1',
    title: 'Ana Sayfa',
    slug: '/',
    updatedAt: '2024-03-20 14:30',
    status: 'published',
    widgets: [
      {
        id: 'initial-section',
        type: 'section',
        props: WIDGET_DEFAULTS.section,
        children: [
          {
            id: 'initial-heading',
            type: 'heading',
            props: { ...WIDGET_DEFAULTS.heading, content: 'Geleceğin Web Sitesini Tasarlayın' },
          },
          {
            id: 'initial-text',
            type: 'text',
            props: { ...WIDGET_DEFAULTS.text, content: 'Sürükle bırak editörümüz ile kod yazmadan profesyonel web siteleri oluşturun.' },
          }
        ],
      },
    ],
  },
  {
    id: 'page-2',
    title: 'Hakkımızda',
    slug: '/hakkimizda',
    updatedAt: '2024-03-19 10:15',
    status: 'published',
    widgets: [],
  },
  {
    id: 'page-3',
    title: 'İletişim',
    slug: '/iletisim',
    updatedAt: '2024-03-18 16:45',
    status: 'draft',
    widgets: [],
  }
];

const INITIAL_PLUGINS = [
  { id: 1, name: 'Antispam Koruması', description: 'Yorum ve form gönderimlerindeki spamları otomatik olarak engeller.', version: '2.1.0', active: true, icon: ShieldCheck, color: 'emerald', slug: 'antispam' },
  { id: 2, name: 'Yedek Alma', description: 'Web sitenizin veritabanını ve dosyalarını günlük olarak yedekler.', version: '1.5.4', active: true, icon: Database, color: 'blue', slug: 'backup' },
  { id: 3, name: 'Google Site Kit', description: 'Google Search Console, Analytics ve AdSense verilerini dashboarda getirir.', version: '1.12.0', active: false, icon: Globe, color: 'amber', slug: 'google-site-kit' },
  { id: 4, name: 'Cache Optimizer', description: 'Sayfa yükleme hızlarını önbellekleme teknolojisi ile optimize eder.', version: '4.0.2', active: true, icon: Zap, color: 'purple', slug: 'cache' },
  { id: 5, name: 'Çeviri (WPML)', description: 'Web sitenizi birden fazla dilde yayınlamanıza olanak tanır.', version: '3.2.1', active: false, icon: Languages, color: 'indigo', slug: 'translation' },
  { id: 6, name: 'Website llms.txt', description: 'Yapay zeka botları için llms.txt dosyasını otomatik oluşturur ve yönetir.', version: '1.0.0', active: true, icon: FileText, color: 'rose', slug: 'llms-txt' },
];

const INITIAL_POSTS: Post[] = [
  { id: 1, title: 'E-Ticaret Satışlarınızı Artırmanın 10 Yolu', author: 'Admin', category: 'Pazarlama', date: '2024-03-20', status: 'Yayında', slug: 'eticaret-satis-artirma', tags: ['E-Ticaret', 'Satış'], widgets: [] },
  { id: 2, title: 'Yeni Ürün Koleksiyonumuz Yayında!', author: 'Mehmet Yılmaz', category: 'Duyurular', date: '2024-03-18', status: 'Taslak', slug: 'yeni-urun-koleksiyonu', tags: ['Ürün', 'Koleksiyon'], widgets: [] },
  { id: 3, title: 'Müşteri Memnuniyeti Neden Önemlidir?', author: 'Admin', category: 'Rehber', date: '2024-03-15', status: 'Yayında', slug: 'musteri-memnuniyeti', tags: ['Müşteri', 'Memnuniyet'], widgets: [] },
];

const INITIAL_FORMS: Form[] = [
  { 
    id: 1, 
    name: 'İletişim Formu', 
    submissions: 124, 
    lastSubmission: '10 dk önce', 
    status: 'Aktif',
    fields: [
      { id: 'f1', type: 'text', label: 'Ad Soyad', placeholder: 'Adınızı girin', required: true },
      { id: 'f2', type: 'email', label: 'E-posta', placeholder: 'E-posta adresiniz', required: true },
      { id: 'f3', type: 'textarea', label: 'Mesajınız', placeholder: 'Mesajınızı yazın', required: true },
    ]
  },
  { 
    id: 2, 
    name: 'Bülten Kayıt', 
    submissions: 450, 
    lastSubmission: '2 saat önce', 
    status: 'Aktif',
    fields: [
      { id: 'f4', type: 'email', label: 'E-posta', placeholder: 'E-posta adresiniz', required: true },
    ]
  },
];

const INITIAL_PRODUCTS: Product[] = [
  { id: 1, name: 'Kablosuz Kulaklık v2', sku: 'WH-001', price: '1299', stock: 45, category: 'Elektronik', rating: 4.8, description: 'Yüksek kaliteli ses deneyimi sunan yeni nesil kablosuz kulaklık.' },
  { id: 2, name: 'Mekanik Klavye RGB', sku: 'MK-002', price: '850', stock: 12, category: 'Aksesuar', rating: 4.5, description: 'RGB aydınlatmalı, dayanıklı mekanik anahtarlı oyuncu klavyesi.' },
  { id: 3, name: 'Akıllı Saat Pro', sku: 'SW-003', price: '2450', stock: 0, category: 'Elektronik', rating: 4.9, description: 'Sağlık takibi ve bildirimler için gelişmiş akıllı saat.' },
  { id: 4, name: 'Gaming Mouse', sku: 'GM-004', price: '450', stock: 89, category: 'Aksesuar', rating: 4.2, description: 'Hassas sensörlü ve ergonomik tasarımlı oyuncu faresi.' },
];

const INITIAL_USERS: User[] = [
  { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'Yönetici', status: 'Aktif', avatar: 'AD' },
  { id: 2, name: 'Mehmet Yılmaz', email: 'mehmet@example.com', role: 'Editör', status: 'Aktif', avatar: 'MY' },
  { id: 3, name: 'Ayşe Demir', email: 'ayse@example.com', role: 'Müşteri Hizmetleri', status: 'Pasif', avatar: 'AD' },
  { id: 4, name: 'Canan Öz', email: 'canan@example.com', role: 'Editör', status: 'Aktif', avatar: 'CÖ' },
  { id: 5, name: 'Bülent Ece', email: 'bulent@example.com', role: 'Müşteri Hizmetleri', status: 'Aktif', avatar: 'BE' },
];

const INITIAL_TEMPLATES: Template[] = [
  { id: 't1', title: 'Ana Menü (Header)', type: 'header', updatedAt: '2 saat önce', widgets: [] },
  { id: 't2', title: 'Modern Footer', type: 'footer', updatedAt: 'Dün', widgets: [] },
  { id: 't3', title: 'Özellikler Bölümü', type: 'section', updatedAt: '3 gün önce', widgets: [] },
];

export default function App() {
  const [view, setView] = useState<View>('admin');
  const [adminTab, setAdminTab] = useState<AdminTab>('dashboard');
  const [pages, setPages] = useState<Page[]>(INITIAL_PAGES);
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [forms, setForms] = useState<Form[]>(INITIAL_FORMS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [templates, setTemplates] = useState<Template[]>(INITIAL_TEMPLATES);
  const [plugins, setPlugins] = useState(INITIAL_PLUGINS);
  const [editingPageId, setEditingPageId] = useState<string | null>(null);
  const [editingPostId, setEditingPostId] = useState<number | null>(null);
  const [editingFormId, setEditingFormId] = useState<number | null>(null);
  const [editingProductId, setEditingProductId] = useState<number | null>(null);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);
  const [editorRightTab, setEditorRightTab] = useState<'settings' | 'seo'>('settings');
  
  // Editor States
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedWidgetId, setSelectedWidgetId] = useState<string | null>(null);
  const [draggedType, setDraggedType] = useState<WidgetType | null>(null);
  const [dropInfo, setDropInfo] = useState<{ id: string; position: 'before' | 'after' | 'inside' } | null>(null);

  // Sync widgets when starting to edit a page or post
  useEffect(() => {
    if (editingPageId) {
      const page = pages.find(p => p.id === editingPageId);
      if (page) {
        setWidgets(page.widgets);
      }
    } else if (editingPostId) {
      const post = posts.find(p => p.id === editingPostId);
      if (post) {
        setWidgets(post.widgets || []);
      }
    } else if (editingTemplateId) {
      const template = templates.find(t => t.id === editingTemplateId);
      if (template) {
        setWidgets(template.widgets || []);
      }
    }
  }, [editingPageId, editingPostId, editingTemplateId]);

  const handleSave = () => {
    if (editingPageId) {
      setPages(prev => prev.map(p => 
        p.id === editingPageId 
          ? { ...p, widgets, updatedAt: new Date().toLocaleString('tr-TR').slice(0, 16) } 
          : p
      ));
      setView('admin');
      setEditingPageId(null);
    } else if (editingPostId) {
      setPosts(prev => prev.map(p => 
        p.id === editingPostId 
          ? { ...p, widgets } 
          : p
      ));
      setView('admin');
      setEditingPostId(null);
    } else if (editingTemplateId) {
      setTemplates(prev => prev.map(t => 
        t.id === editingTemplateId 
          ? { ...t, widgets, updatedAt: 'Az önce' } 
          : t
      ));
      setView('admin');
      setEditingTemplateId(null);
    }
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    setActiveId(active.id as string);
    
    if (active.data.current?.isSidebarItem) {
      setDraggedType(active.data.current.type);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { over, active, activatorEvent } = event;
    if (!over || over.id === active.id) {
      setDropInfo(null);
      return;
    }

    const overId = over.id as string;
    
    // Handle empty canvas drop
    if (overId === 'empty-canvas') {
      setDropInfo({ id: 'empty-canvas', position: 'inside' });
      return;
    }

    const overData = over.data.current;
    const overElement = document.querySelector(`[data-id="${overId}"]`);
    if (!overElement) return;

    const rect = overElement.getBoundingClientRect();
    
    let pointerY: number;
    
    // Use the actual pointer coordinates from the event if available
    if ((event as any).pointerValues) {
      pointerY = (event as any).pointerValues.y;
    } else if (activatorEvent instanceof MouseEvent) {
      pointerY = activatorEvent.clientY;
    } else if (activatorEvent instanceof TouchEvent) {
      pointerY = activatorEvent.touches[0].clientY;
    } else {
      const activeRect = active.rect.current.translated;
      pointerY = activeRect ? activeRect.top + activeRect.height / 2 : 0;
    }

    const y = pointerY - rect.top;
    const isContainer = overData?.type === 'section' || overData?.type === 'column';
    const isDraggingSection = active.data.current?.type === 'section';
    
    // More generous threshold for sections, especially when dragging another section
    const thresholdPercentage = isDraggingSection ? 0.3 : 0.2;
    const containerThreshold = Math.max(Math.min(rect.height * thresholdPercentage, 100), 40); 

    let position: 'before' | 'after' | 'inside' = 'after';

    if (isContainer) {
      if (y < containerThreshold) position = 'before';
      else if (y > rect.height - containerThreshold) position = 'after';
      else position = 'inside';
    } else {
      if (y < rect.height / 2) position = 'before';
      else position = 'after';
    }

    setDropInfo({ id: overId, position });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    setActiveId(null);
    setDraggedType(null);
    const finalDropInfo = dropInfo;
    setDropInfo(null);

    if (!over || !finalDropInfo) return;

    // Handle dropping on empty canvas
    if (finalDropInfo.id === 'empty-canvas') {
      const type = active.data.current?.type as WidgetType;
      if (!type) return;
      
      const newId = generateId();
      const newWidget: Widget = {
        id: newId,
        type,
        props: { ...WIDGET_DEFAULTS[type] },
        children: (type === 'section' || type === 'column') ? [] : undefined,
      };
      setWidgets([newWidget]);
      setSelectedWidgetId(newId);
      return;
    }

    if (active.data.current?.isSidebarItem) {
      const type = active.data.current.type as WidgetType;
      const newId = generateId();
      const newWidget: Widget = {
        id: newId,
        type,
        props: { ...WIDGET_DEFAULTS[type] },
        children: (type === 'section' || type === 'column') ? [] : undefined,
      };

      setWidgets(prev => insertWidgetIntoTree(prev, newWidget, finalDropInfo.id, finalDropInfo.position));
      setSelectedWidgetId(newId);
      return;
    }

    if (active.id !== over.id) {
      const activeWidget = findWidgetById(widgets, active.id as string);
      if (activeWidget) {
        if (isChildOf(activeWidget, finalDropInfo.id)) {
          return;
        }

        setWidgets(prev => {
          const withoutActive = removeWidgetFromTree(prev, active.id as string);
          return insertWidgetIntoTree(withoutActive, activeWidget, finalDropInfo.id, finalDropInfo.position);
        });
      }
    }
  };

  const handleUpdateWidget = (id: string, props: any) => {
    setWidgets(prev => updateWidgetInTree(prev, id, { props }));
  };

  const handleDeleteWidget = (id: string) => {
    setWidgets(prev => removeWidgetFromTree(prev, id));
    setSelectedWidgetId(null);
  };

  const handleMoveWidget = (id: string, direction: 'up' | 'down') => {
    setWidgets(prev => moveWidgetInTree(prev, id, direction));
  };

  const handleAddWidgetToBottom = (type: WidgetType) => {
    const newId = generateId();
    const newWidget: Widget = {
      id: newId,
      type,
      props: { ...WIDGET_DEFAULTS[type] },
      children: (type === 'section' || type === 'column') ? [] : undefined,
    };
    setWidgets(prev => [...prev, newWidget]);
    setSelectedWidgetId(newId);
  };

  const selectedWidget = selectedWidgetId ? findWidgetById(widgets, selectedWidgetId) : null;

  const renderWidgets = (items: Widget[]) => {
    return (
      <SortableContext items={items.map(w => w.id)} strategy={verticalListSortingStrategy}>
        {items.map((widget) => (
          <SortableWidget
            key={widget.id}
            widget={widget}
            isSelected={selectedWidgetId === widget.id}
            isDraggingActive={!!activeId}
            dropPosition={dropInfo?.id === widget.id ? dropInfo.position : null}
            onSelect={(w) => setSelectedWidgetId(w.id)}
            onDelete={handleDeleteWidget}
            onMoveUp={(id) => handleMoveWidget(id, 'up')}
            onMoveDown={(id) => handleMoveWidget(id, 'down')}
            renderChildren={widget.children ? renderWidgets : undefined}
          />
        ))}
      </SortableContext>
    );
  };

  const DroppableEmptyState = () => {
    const { setNodeRef, isOver } = useDroppable({
      id: 'empty-canvas',
    });

    return (
      <div 
        ref={setNodeRef}
        className={cn(
          "flex flex-col items-center justify-center h-[400px] border-2 border-dashed m-8 rounded-xl transition-all",
          isOver ? "border-blue-500 bg-blue-50" : "border-zinc-200 bg-zinc-50"
        )}
      >
        <Plus className={cn("w-12 h-12 mb-4 transition-colors", isOver ? "text-blue-500" : "text-zinc-300")} />
        <p className={cn("font-medium transition-colors", isOver ? "text-blue-600" : "text-zinc-500")}>
          Sayfa boş. Widget ekleyerek başlayın.
        </p>
      </div>
    );
  };

  if (view === 'admin') {
    return (
      <div className="flex h-screen w-full bg-[#F8F9FA] font-sans text-zinc-900 overflow-hidden">
        {/* Admin Sidebar */}
        <aside className="w-64 bg-[#1E1E2D] text-zinc-400 flex flex-col border-r border-zinc-800">
          <div className="p-6 flex items-center gap-3 border-b border-zinc-800">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
              C
            </div>
            <span className="text-white font-bold text-lg tracking-tight">CMS Admin</span>
          </div>
          
          <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
            {/* Ana Menü */}
            <div className="space-y-1">
              <div className="px-4 py-2 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Genel</div>
              <button 
                onClick={() => setAdminTab('dashboard')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'dashboard' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Layout className="w-4 h-4" />
                <span>Dashboard</span>
              </button>
            </div>

            {/* İçerik Yönetimi */}
            <div className="space-y-1">
              <div className="px-4 py-2 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">İçerik</div>
              <button 
                onClick={() => setAdminTab('posts')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'posts' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <FileEdit className="w-4 h-4" />
                <span>Yazılar</span>
              </button>
              <button 
                onClick={() => setAdminTab('pages')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'pages' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <FileText className="w-4 h-4" />
                <span>Sayfalar</span>
              </button>
              <button 
                onClick={() => setAdminTab('media')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'media' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Medya</span>
              </button>
              <button 
                onClick={() => setAdminTab('comments')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'comments' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Yorumlar</span>
              </button>
              <button 
                onClick={() => setAdminTab('forms')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'forms' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <ClipboardList className="w-4 h-4" />
                <span>Formlar</span>
              </button>
            </div>

            {/* E-Ticaret */}
            <div className="space-y-1">
              <div className="px-4 py-2 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">E-Ticaret</div>
              <button 
                onClick={() => setAdminTab('ecommerce')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'ecommerce' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Mağaza</span>
              </button>
              <button 
                onClick={() => setAdminTab('products')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'products' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Package className="w-4 h-4" />
                <span>Ürünler</span>
              </button>
              <button 
                onClick={() => setAdminTab('shipping')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'shipping' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Truck className="w-4 h-4" />
                <span>Kargo</span>
              </button>
              <button 
                onClick={() => setAdminTab('coupons')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'coupons' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Ticket className="w-4 h-4" />
                <span>Kuponlar</span>
              </button>
              <button 
                onClick={() => setAdminTab('analytics')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'analytics' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Analitik</span>
              </button>
            </div>

            {/* Görünüm & Araçlar */}
            <div className="space-y-1">
              <div className="px-4 py-2 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Görünüm</div>
              <button 
                onClick={() => setAdminTab('themes')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'themes' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Palette className="w-4 h-4" />
                <span>Temalar</span>
              </button>
              <button 
                onClick={() => setAdminTab('templates')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'templates' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Layout className="w-4 h-4" />
                <span>Şablonlar</span>
              </button>
              <button 
                onClick={() => setAdminTab('plugins')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'plugins' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Puzzle className="w-4 h-4" />
                <span>Eklentiler</span>
              </button>
              <button 
                onClick={() => setAdminTab('users')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'users' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Users className="w-4 h-4" />
                <span>Kullanıcılar</span>
              </button>
              <button 
                onClick={() => setAdminTab('settings')}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                  adminTab === 'settings' ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Settings className="w-4 h-4" />
                <span>Ayarlar</span>
              </button>
            </div>

            {/* Aktif Eklentiler */}
            {plugins.some(p => p.active) && (
              <div className="space-y-1">
                <div className="px-4 py-2 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Aktif Eklentiler</div>
                {plugins.filter(p => p.active).map(plugin => (
                  <button 
                    key={plugin.id}
                    onClick={() => setAdminTab(`plugin-${plugin.slug}`)}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm",
                      adminTab === `plugin-${plugin.slug}` ? "bg-blue-500/10 text-blue-400 font-medium" : "hover:bg-zinc-800 hover:text-white"
                    )}
                  >
                    <plugin.icon className="w-4 h-4" />
                    <span className="truncate">{plugin.name}</span>
                  </button>
                ))}
              </div>
            )}
          </nav>
          
          <div className="p-4 border-t border-zinc-800">
            <button 
              onClick={() => setAdminTab('profile')}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                adminTab === 'profile' ? "bg-zinc-800 text-white" : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
              )}
            >
              <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-xs text-white group-hover:bg-blue-500 transition-colors">
                AD
              </div>
              <div className="flex-1 overflow-hidden text-left">
                <p className="text-sm font-medium truncate">Admin User</p>
                <p className="text-[10px] text-zinc-500 truncate uppercase tracking-widest">Profilim</p>
              </div>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-8 shrink-0">
            <div className="flex items-center gap-4">
              <Menu className="w-5 h-5 text-zinc-400 lg:hidden" />
              <h1 className="text-xl font-bold text-zinc-800">
                {adminTab === 'dashboard' ? 'Dashboard' : 
                 adminTab === 'posts' ? 'Yazılar' : 
                 adminTab === 'pages' ? 'Sayfalar' : 
                 adminTab === 'media' ? 'Medya' : 
                 adminTab === 'comments' ? 'Yorumlar' : 
                 adminTab === 'forms' ? 'Formlar' : 
                 adminTab === 'ecommerce' ? 'Mağaza' : 
                 adminTab === 'products' ? 'Ürünler' : 
                 adminTab === 'themes' ? 'Temalar' : 
                 adminTab === 'plugins' ? 'Eklentiler' : 
                 adminTab === 'seo' ? 'SEO' : 
                 adminTab === 'users' ? 'Kullanıcılar' : 
                 adminTab === 'settings' ? 'Ayarlar' : 
                 adminTab === 'profile' ? 'Profilim' : 
                 adminTab.startsWith('plugin-') ? plugins.find(p => `plugin-${p.slug}` === adminTab)?.name : 'Ayarlar'}
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input 
                  type="text" 
                  placeholder="Ara..." 
                  className="pl-10 pr-4 py-2 bg-zinc-100 border-transparent rounded-full text-sm focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none w-64"
                />
              </div>
              <button className="p-2 text-zinc-400 hover:text-zinc-600 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
              {adminTab === 'pages' && (
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-sm">
                  <Plus className="w-4 h-4" />
                  Yeni Sayfa
                </button>
              )}
            </div>
          </header>

          {/* Tab Content */}
          <div className="flex-1 overflow-auto">
            {adminTab === 'dashboard' ? (
              <Dashboard />
            ) : adminTab === 'posts' ? (
              <PostsList 
                posts={posts}
                setPosts={setPosts}
                onEdit={(id) => {
                  setEditingPostId(id);
                  setView('editor');
                }} 
              />
            ) : adminTab === 'pages' ? (
              <div className="p-8">
                {/* ... existing pages table ... */}
                <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-zinc-50 border-b border-zinc-200">
                        <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Sayfa Başlığı</th>
                        <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Slug</th>
                        <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Durum</th>
                        <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider">Son Güncelleme</th>
                        <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-wider text-right">İşlemler</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100">
                      {pages.map((page) => (
                        <tr key={page.id} className="hover:bg-zinc-50/50 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center text-zinc-400">
                                <FileText className="w-5 h-5" />
                              </div>
                              <span className="font-bold text-zinc-800">{page.title}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <code className="text-xs bg-zinc-100 text-zinc-600 px-2 py-1 rounded">{page.slug}</code>
                          </td>
                          <td className="px-6 py-4">
                            <span className={cn(
                              "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                              page.status === 'published' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                            )}>
                              {page.status === 'published' ? 'Yayında' : 'Taslak'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-zinc-500">
                            {page.updatedAt}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={() => {
                                  setEditingPageId(page.id);
                                  setView('editor');
                                }}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="Düzenle"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button className="p-2 text-zinc-400 hover:bg-zinc-100 rounded-lg transition-colors" title="Önizle">
                                <ExternalLink className="w-4 h-4" />
                              </button>
                              <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Sil">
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
            ) : adminTab === 'media' ? (
              <MediaLibrary />
            ) : adminTab === 'comments' ? (
              <CommentsList />
            ) : adminTab === 'forms' ? (
              <FormsList 
                forms={forms}
                onEdit={(id) => {
                  setEditingFormId(id);
                  setView('form-editor');
                }}
                onCreate={() => {
                  const newForm: Form = {
                    id: Date.now(),
                    name: 'Yeni Form',
                    submissions: 0,
                    lastSubmission: 'Hiç yok',
                    status: 'Aktif',
                    fields: []
                  };
                  setForms([...forms, newForm]);
                  setEditingFormId(newForm.id);
                  setView('form-editor');
                }}
              />
            ) : adminTab === 'ecommerce' ? (
              <Dashboard />
            ) : adminTab === 'products' ? (
              <ProductsList 
                products={products}
                onEdit={(id) => {
                  setEditingProductId(id);
                }}
                onCreate={() => {
                  const newProduct: Product = {
                    id: Date.now(),
                    name: 'Yeni Ürün',
                    sku: `SKU-${Date.now().toString().slice(-4)}`,
                    price: '0',
                    stock: 0,
                    category: 'Elektronik',
                    rating: 0,
                    description: ''
                  };
                  setProducts([...products, newProduct]);
                  setEditingProductId(newProduct.id);
                }}
              />
            ) : adminTab === 'shipping' ? (
              <ShippingSettings />
            ) : adminTab === 'coupons' ? (
              <CouponsList />
            ) : adminTab === 'analytics' ? (
              <Analytics />
            ) : adminTab === 'themes' ? (
              <ThemesList />
            ) : adminTab === 'templates' ? (
              <TemplatesList 
                templates={templates}
                onEdit={(id) => {
                  setEditingTemplateId(id);
                  const template = templates.find(t => t.id === id);
                  if (template) {
                    setWidgets(template.widgets);
                    setView('editor');
                  }
                }}
                onCreate={() => {
                  const newTemplate: Template = {
                    id: `t-${Date.now()}`,
                    title: 'Yeni Şablon',
                    type: 'section',
                    updatedAt: 'Az önce',
                    widgets: []
                  };
                  setTemplates([...templates, newTemplate]);
                  setEditingTemplateId(newTemplate.id);
                  setWidgets([]);
                  setView('editor');
                }}
                onDelete={(id) => setTemplates(prev => prev.filter(t => t.id !== id))}
              />
            ) : adminTab === 'plugins' ? (
              <PluginsList 
                plugins={plugins} 
                onToggle={(id) => setPlugins(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p))} 
              />
            ) : adminTab === 'users' ? (
              <UsersList 
                users={users}
                onEdit={(id) => setEditingUserId(id)}
                onCreate={() => {
                  const newUser: User = {
                    id: Date.now(),
                    name: 'Yeni Kullanıcı',
                    email: '',
                    role: 'Kullanıcı',
                    status: 'Aktif'
                  };
                  setUsers([...users, newUser]);
                  setEditingUserId(newUser.id);
                }}
              />
            ) : adminTab === 'settings' ? (
              <SettingsView />
            ) : adminTab === 'profile' ? (
              <Profile />
            ) : (
              <PluginSettingsPage plugin={plugins.find(p => `plugin-${p.slug}` === adminTab)} />
            )}
          </div>
        </main>

        <AnimatePresence>
          {editingProductId && (
            <ProductEditor 
              product={products.find(p => p.id === editingProductId)!}
              onSave={(updatedProduct) => {
                setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
                setEditingProductId(null);
              }}
              onClose={() => setEditingProductId(null)}
            />
          )}
          {editingUserId && (
            <UserEditor 
              user={users.find(u => u.id === editingUserId)!}
              onSave={(updatedUser) => {
                setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
                setEditingUserId(null);
              }}
              onClose={() => setEditingUserId(null)}
            />
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (view === 'form-editor' && editingFormId) {
    const form = forms.find(f => f.id === editingFormId);
    if (!form) return null;

    return (
      <FormEditor 
        form={form}
        onSave={(updatedForm) => {
          setForms(prev => prev.map(f => f.id === updatedForm.id ? updatedForm : f));
          setView('admin');
          setEditingFormId(null);
        }}
        onBack={() => {
          setView('admin');
          setEditingFormId(null);
        }}
      />
    );
  }

  if (view === 'editor') {
    const isPost = !!editingPostId;
    const isTemplate = !!editingTemplateId;
    const item = isPost 
      ? posts.find(p => p.id === editingPostId)
      : isTemplate
      ? templates.find(t => t.id === editingTemplateId)
      : pages.find(p => p.id === editingPageId);

    if (!item) return null;

    return (
      <div className="flex h-screen w-full bg-zinc-100 overflow-hidden font-sans text-zinc-900">
        <DndContext
          sensors={sensors}
          collisionDetection={rectIntersection}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          {/* Left Sidebar */}
          <aside className="w-72 bg-white border-r border-zinc-200 flex flex-col shrink-0 shadow-xl z-30">
            <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
              <h2 className="font-bold text-zinc-800 flex items-center gap-2">
                <Layout className="w-4 h-4 text-blue-500" />
                Widgetlar
              </h2>
              <button 
                onClick={() => {
                  setEditingPageId(null);
                  setEditingPostId(null);
                  setEditingTemplateId(null);
                  setView('admin');
                }}
                className="text-xs text-zinc-500 hover:text-zinc-800 font-medium flex items-center gap-1"
              >
                Geri Dön
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4">
              <Sidebar onAddWidget={handleAddWidgetToBottom} />
            </div>
          </aside>

          {/* Main Canvas Area */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            {/* Top Bar */}
            <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-6 shrink-0 z-20 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
                    {isPost ? 'Yazı Düzenleniyor:' : isTemplate ? 'Şablon Düzenleniyor:' : 'Sayfa Düzenleniyor:'}
                  </span>
                  <span className="font-bold text-zinc-800">{item.title}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 rounded-lg transition-colors">
                  <Eye className="w-4 h-4" />
                  Önizleme
                </button>
                <button 
                  onClick={handleSave}
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-lg shadow-sm transition-all shadow-blue-500/20 active:scale-95"
                >
                  <Save className="w-4 h-4" />
                  Kaydet ve Çık
                </button>
              </div>
            </header>

            {/* Canvas */}
            <main className="flex-1 overflow-y-auto overflow-x-hidden pt-20 pb-32 px-12 bg-zinc-100 scroll-smooth">
              <div className={cn(
                "max-w-5xl mx-auto bg-white shadow-2xl min-h-[800px] rounded-sm ring-1 ring-zinc-200",
                isPost ? "p-12" : "p-0"
              )}>
                {isPost && (
                  <input 
                    type="text" 
                    value={item.title}
                    onChange={(e) => setPosts(prev => prev.map(p => p.id === item.id ? { ...p, title: e.target.value } : p))}
                    placeholder="Yazı Başlığı"
                    className="w-full text-4xl font-black text-zinc-900 placeholder:text-zinc-200 border-none focus:ring-0 bg-transparent p-0 mb-8"
                  />
                )}
                {isTemplate && (
                  <input 
                    type="text" 
                    value={item.title}
                    onChange={(e) => setTemplates(prev => prev.map(t => t.id === item.id ? { ...t, title: e.target.value } : t))}
                    placeholder="Şablon Başlığı"
                    className="w-full text-4xl font-black text-zinc-900 placeholder:text-zinc-200 border-none focus:ring-0 bg-transparent p-0 mb-8"
                  />
                )}
                <div className="p-0">
                  {widgets.length === 0 ? (
                    <DroppableEmptyState />
                  ) : (
                    renderWidgets(widgets)
                  )}
                </div>
              </div>
            </main>
          </div>

          {/* Right Sidebar (Settings & Property Editor) */}
          <div className="flex flex-col border-l border-zinc-200 bg-white w-80 shrink-0 overflow-hidden">
            <div className="flex border-b border-zinc-100">
              <button 
                onClick={() => {
                  setSelectedWidgetId(null);
                  setEditorRightTab('settings');
                }}
                className={cn(
                  "flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-colors",
                  !selectedWidgetId && editorRightTab === 'settings' ? "text-blue-600 border-b-2 border-blue-600" : "text-zinc-400 hover:text-zinc-600"
                )}
              >
                {isPost ? 'Yazı' : isTemplate ? 'Şablon' : 'Sayfa'}
              </button>
              <button 
                onClick={() => {
                  setSelectedWidgetId(null);
                  setEditorRightTab('seo');
                }}
                className={cn(
                  "flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-colors",
                  !selectedWidgetId && editorRightTab === 'seo' ? "text-blue-600 border-b-2 border-blue-600" : "text-zinc-400 hover:text-zinc-600"
                )}
              >
                SEO
              </button>
              <button 
                disabled={!selectedWidgetId}
                className={cn(
                  "flex-1 py-3 text-[10px] font-black uppercase tracking-widest transition-colors disabled:opacity-30",
                  selectedWidgetId ? "text-blue-600 border-b-2 border-blue-600" : "text-zinc-400"
                )}
              >
                Widget
              </button>
            </div>
            
            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                {selectedWidgetId ? (
                  <motion.div
                    key="property-editor"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="h-full"
                  >
                    <PropertyEditor
                      selectedWidget={selectedWidget}
                      onUpdate={handleUpdateWidget}
                      onDelete={handleDeleteWidget}
                      onClose={() => setSelectedWidgetId(null)}
                    />
                  </motion.div>
                ) : editorRightTab === 'seo' ? (
                  <motion.div
                    key="seo-settings"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="h-full"
                  >
                    <EditorSEOSettings 
                      item={item}
                      onUpdate={(updates) => {
                        if (isPost) {
                          setPosts(prev => prev.map(p => p.id === item.id ? { ...p, ...updates } : p));
                        } else {
                          setPages(prev => prev.map(p => p.id === item.id ? { ...p, ...updates } : p));
                        }
                      }}
                      onClose={() => setEditorRightTab('settings')}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="settings-sidebar"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="h-full"
                  >
                    {isPost ? (
                      <PostSettingsSidebar 
                        post={item as Post}
                        onUpdate={(updates) => setPosts(prev => prev.map(p => p.id === item.id ? { ...p, ...updates } : p))}
                        onClose={() => setEditingPostId(null)}
                      />
                    ) : isTemplate ? (
                      <div className="p-6 space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Şablon Türü</label>
                          <select 
                            value={(item as Template).type}
                            onChange={(e) => setTemplates(prev => prev.map(t => t.id === item.id ? { ...t, type: e.target.value as any } : t))}
                            className="w-full px-4 py-3 bg-zinc-50 border border-zinc-100 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-500/20 outline-none appearance-none cursor-pointer"
                          >
                            <option value="header">Üst Bilgi (Header)</option>
                            <option value="footer">Alt Bilgi (Footer)</option>
                            <option value="section">Bölüm (Section)</option>
                            <option value="single">Tekil (Single)</option>
                            <option value="archive">Arşiv (Archive)</option>
                          </select>
                        </div>
                      </div>
                    ) : (
                      <PageSettingsSidebar 
                        page={item as Page}
                        onUpdate={(updates) => setPages(prev => prev.map(p => p.id === item.id ? { ...p, ...updates } : p))}
                        onClose={() => setEditingPageId(null)}
                      />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Drag Overlay */}
          <DragOverlay dropAnimation={{
            sideEffects: defaultDropAnimationSideEffects({
              styles: {
                active: {
                  opacity: '0.5',
                },
              },
            }),
          }}>
            {activeId ? (
              <div className="p-4 bg-white border-2 border-blue-500 text-blue-600 rounded-xl shadow-2xl cursor-grabbing flex flex-col items-center justify-center w-32 h-24 gap-2 bg-opacity-90 backdrop-blur-sm">
                {draggedType ? (
                  <>
                    {(() => {
                      const widget = AVAILABLE_WIDGETS.find(w => w.type === draggedType);
                      const Icon = widget?.icon || Play;
                      return (
                        <>
                          <Icon className="w-8 h-8" />
                          <span className="text-xs font-bold uppercase tracking-wider">{widget?.label}</span>
                        </>
                      );
                    })()}
                  </>
                ) : (
                  <>
                    <Play className="w-6 h-6 fill-current" />
                    <span className="text-xs font-bold uppercase tracking-wider">Taşınıyor...</span>
                  </>
                )}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    );
  }
}
