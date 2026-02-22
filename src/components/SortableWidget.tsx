import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Widget } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { WIDGET_NAMES } from '../constants';
import { GripVertical, Trash2, ChevronUp, ChevronDown, MapPin, Star, Quote, PanelRight, Share2, Check, Info, AlertCircle, AlertTriangle, ShoppingBag, ShoppingCart, Package, ChevronRight, Box as BoxIcon, CreditCard as CreditCardIcon, ClipboardList as ClipboardListIcon } from 'lucide-react';

interface SortableWidgetProps {
  widget: Widget;
  isSelected: boolean;
  isDraggingActive: boolean;
  dropPosition: 'before' | 'after' | 'inside' | null;
  onSelect: (widget: Widget) => void;
  onDelete?: (id: string) => void;
  onMoveUp?: (id: string) => void;
  onMoveDown?: (id: string) => void;
  renderChildren?: (children: Widget[]) => React.ReactNode;
}

export const SortableWidget: React.FC<SortableWidgetProps> = ({ 
  widget, 
  isSelected, 
  isDraggingActive,
  dropPosition,
  onSelect, 
  onDelete,
  onMoveUp,
  onMoveDown,
  renderChildren 
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: widget.id,
    data: {
      type: widget.type,
      widget,
    },
  });

  const style = {
    transform: isDragging ? undefined : CSS.Transform.toString(transform),
    transition: isDragging ? undefined : transition,
    opacity: isDragging ? 0.3 : 1,
    margin: widget.props.margin,
    padding: widget.props.padding,
    alignSelf: widget.props.alignSelf,
    order: widget.props.order,
    position: widget.props.position,
    zIndex: isDragging ? 0 : widget.props.zIndex,
  };

  const isHidden = widget.props.responsiveDesktop === false || 
                   widget.props.responsiveTablet === false || 
                   widget.props.responsiveMobile === false;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(widget);
  };

  const renderContent = () => {
    const { props } = widget;
    
    switch (widget.type) {
      case 'section':
        const SectionTag = (props.htmlTag || 'section') as any;
        const bgStyle: React.CSSProperties = {};
        
        if (props.backgroundType === 'gradient') {
          bgStyle.background = props.backgroundGradient;
        } else if (props.backgroundType === 'image') {
          bgStyle.backgroundImage = `url(${props.backgroundImage})`;
          bgStyle.backgroundSize = 'cover';
          bgStyle.backgroundPosition = 'center';
        } else {
          bgStyle.backgroundColor = props.backgroundColor;
        }

        return (
          <SectionTag 
            id={props.cssId}
            className={cn(
              "w-full relative transition-all duration-200",
              props.cssClass,
              isDraggingActive && "outline-1 outline-dashed outline-zinc-300",
              dropPosition === 'inside' && "bg-blue-50/50 outline-2 outline-blue-400 z-20",
              isHidden && "opacity-40 grayscale-[0.5]"
            )}
            style={{ 
              ...bgStyle,
              width: props.width,
              height: props.height,
              borderStyle: props.borderType,
              borderWidth: props.borderWidth,
              borderColor: props.borderColor,
              borderRadius: props.borderRadius,
              boxShadow: props.boxShadow,
              overflow: props.overflow,
              minHeight: '100px'
            }}
          >
            {props.backgroundType === 'video' && props.backgroundVideo && (
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <iframe
                  src={`${props.backgroundVideo}?autoplay=1&mute=1&loop=1&controls=0`}
                  className="absolute top-1/2 left-1/2 w-[300%] h-[300%] -translate-x-1/2 -translate-y-1/2"
                  allow="autoplay; encrypted-media"
                />
              </div>
            )}
            <div 
              className={cn(
                "relative z-10 flex h-full",
                props.contentWidth === 'boxed' ? "max-w-7xl mx-auto px-4" : "w-full"
              )}
              style={{
                flexDirection: props.flexDirection || 'column',
                justifyContent: props.justifyContent || 'flex-start',
                alignItems: props.alignItems || 'stretch',
                columnGap: props.columnGap,
                rowGap: props.rowGap,
              }}
            >
              {renderChildren && renderChildren(widget.children || [])}
              {(!widget.children || widget.children.length === 0) && (
                <div className="flex-1 flex items-center justify-center border-2 border-dashed border-zinc-200 rounded-lg m-4 min-h-[60px] text-zinc-400 text-xs italic">
                  Buraya widget bırakın
                </div>
              )}
            </div>
          </SectionTag>
        );
      case 'column':
        return (
          <div 
            id={props.cssId}
            style={{ 
              backgroundColor: props.backgroundColor,
              width: props.width,
              minHeight: '50px'
            }}
            className={cn(
              "flex-1 relative border border-dashed border-zinc-200 hover:border-blue-300 transition-all duration-200",
              props.cssClass,
              isDraggingActive && "border-zinc-400",
              dropPosition === 'inside' && "bg-blue-50/50 border-blue-500 border-solid scale-[1.01] z-20",
              isHidden && "opacity-40 grayscale-[0.5]"
            )}
          >
            {renderChildren && renderChildren(widget.children || [])}
            {(!widget.children || widget.children.length === 0) && (
              <div className="flex-1 flex items-center justify-center border border-dashed border-zinc-200 rounded m-2 min-h-[40px] text-zinc-400 text-[10px] italic">
                Sütun boş
              </div>
            )}
          </div>
        );
      case 'heading':
        const HeadingTag = (props.level || 'h2') as any;
        return (
          <HeadingTag 
            id={props.cssId}
            style={{ color: props.color, fontSize: props.fontSize, textAlign: props.textAlign }}
            className={cn("font-bold leading-tight p-2", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")}
          >
            {props.content}
          </HeadingTag>
        );
      case 'text':
        return (
          <p 
            id={props.cssId}
            style={{ color: props.color, fontSize: props.fontSize, textAlign: props.textAlign }}
            className={cn("whitespace-pre-wrap p-2", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")}
          >
            {props.content}
          </p>
        );
      case 'image':
        return (
          <div id={props.cssId} className={cn("p-2", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")}>
            <img 
              src={props.src} 
              alt={props.alt} 
              style={{ borderRadius: props.borderRadius }}
              className="max-w-full h-auto block mx-auto"
            />
          </div>
        );
      case 'button':
        return (
          <div id={props.cssId} className={cn("p-2", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")} style={{ textAlign: props.textAlign as any }}>
            <button 
              style={{ 
                backgroundColor: props.backgroundColor, 
                color: props.color, 
                borderRadius: props.borderRadius,
                padding: props.padding
              }}
              className="font-medium hover:opacity-90 transition-opacity"
            >
              {props.text}
            </button>
          </div>
        );
      case 'spacer':
        return <div id={props.cssId} style={{ height: props.height }} className={cn("w-full", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")} />;
      case 'video':
        return (
          <div id={props.cssId} className={cn("p-2", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")}>
            <div className="relative w-full overflow-hidden rounded-lg bg-zinc-900" style={{ aspectRatio: props.aspectRatio || '16/9' }}>
              <iframe
                src={props.url}
                className="absolute inset-0 w-full h-full"
                allowFullScreen
              />
            </div>
          </div>
        );
      case 'google_maps':
        return (
          <div id={props.cssId} className={cn("p-2", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")}>
            <div className="w-full bg-zinc-100 rounded-lg flex flex-col items-center justify-center text-zinc-400 gap-2 overflow-hidden" style={{ height: props.height || '400px' }}>
              <MapPin className="w-8 h-8" />
              <span className="text-sm font-medium">{props.address}</span>
              <span className="text-xs">Zoom: {props.zoom}</span>
            </div>
          </div>
        );
      case 'icon_card':
        return (
          <div id={props.cssId} className={cn("p-4 flex flex-col items-center text-center gap-3", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center shadow-sm" style={{ backgroundColor: `${props.iconColor}15`, color: props.iconColor }}>
              <Star className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg">{props.title}</h3>
            <p className="text-sm text-zinc-500">{props.description}</p>
          </div>
        );
      case 'form':
        return (
          <div id={props.cssId} className={cn("p-6 bg-zinc-50 rounded-xl border border-zinc-200 space-y-4", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")}>
            <h3 className="font-bold text-xl">{props.title}</h3>
            <div className="space-y-3">
              {props.fields.split(',').map((field: string) => (
                <div key={field} className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 uppercase">{field.trim()}</label>
                  <div className="h-10 bg-white border border-zinc-200 rounded-lg" />
                </div>
              ))}
            </div>
            <button className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold">{props.buttonText}</button>
          </div>
        );
      case 'search':
        return (
          <div id={props.cssId} className={cn("p-2 flex gap-2", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")}>
            <div className="flex-1 h-10 bg-zinc-100 border border-zinc-200 rounded-lg px-3 flex items-center text-zinc-400 text-sm">
              {props.placeholder}
            </div>
            <button className="px-4 bg-blue-600 text-white rounded-lg font-bold text-sm">{props.buttonText}</button>
          </div>
        );
      case 'blog_posts':
      case 'loop_grid':
        return (
          <div id={props.cssId} className={cn("p-4 grid gap-6", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")} style={{ gridTemplateColumns: `repeat(${props.columns || 3}, 1fr)` }}>
            {Array.from({ length: props.count || 3 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl border border-zinc-200 overflow-hidden shadow-sm">
                <div className="aspect-video bg-zinc-100" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-zinc-200 rounded w-3/4" />
                  <div className="h-3 bg-zinc-100 rounded w-full" />
                  <div className="h-3 bg-zinc-100 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        );
      case 'menu':
        return (
          <div id={props.cssId} className={cn(
            "p-4 flex gap-6 font-bold text-sm text-zinc-600",
            props.layout === 'vertical' ? "flex-col" : "flex-row",
            props.cssClass,
            isHidden && "opacity-40 grayscale-[0.5]"
          )}>
            {props.items.split(',').map((item: string) => (
              <span key={item} className="hover:text-blue-600 cursor-pointer">{item.trim()}</span>
            ))}
          </div>
        );
      case 'gallery':
        return (
          <div id={props.cssId} className={cn("p-4 grid gap-4", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")} style={{ gridTemplateColumns: `repeat(${props.columns || 3}, 1fr)` }}>
            {props.images.split(',').map((img: string, i: number) => (
              <img key={i} src={img.trim()} className="w-full aspect-square object-cover rounded-lg" />
            ))}
          </div>
        );
      case 'price_card':
        return (
          <div id={props.cssId} className={cn("p-8 bg-white border border-zinc-200 rounded-2xl shadow-lg flex flex-col items-center text-center gap-6", props.cssClass, isHidden && "opacity-40 grayscale-[0.5]")}>
            <div className="space-y-1">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{props.plan}</span>
              <div className="flex items-baseline justify-center">
                <span className="text-4xl font-black">{props.price}</span>
                <span className="text-zinc-400 text-sm">{props.period}</span>
              </div>
            </div>
            <ul className="space-y-3 w-full border-t border-zinc-100 pt-6">
              {props.features.split(',').map((f: string) => (
                <li key={f} className="text-sm text-zinc-600 flex items-center justify-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                  {f.trim()}
                </li>
              ))}
            </ul>
            <button className="w-full py-3 bg-zinc-900 text-white rounded-xl font-bold hover:bg-zinc-800 transition-colors">
              {props.buttonText}
            </button>
          </div>
        );
      case 'countdown':
        return (
          <div className="p-6 flex justify-center gap-4">
            {['GÜN', 'SAAT', 'DAK', 'SN'].map(unit => (
              <div key={unit} className="flex flex-col items-center gap-1">
                <div className="w-16 h-16 bg-zinc-900 text-white rounded-xl flex items-center justify-center text-2xl font-black">
                  00
                </div>
                <span className="text-[10px] font-bold text-zinc-400">{unit}</span>
              </div>
            ))}
          </div>
        );
      case 'blockquote':
        return (
          <div className="p-8 border-l-4 border-blue-500 bg-zinc-50 italic">
            <Quote className="w-8 h-8 text-blue-200 mb-4" />
            <p className="text-xl text-zinc-700 mb-4">"{props.text}"</p>
            <cite className="text-sm font-bold text-zinc-500 not-italic">— {props.author}</cite>
          </div>
        );
      case 'loop_carousel':
      case 'media_carousel':
      case 'carousel':
      case 'slides':
      case 'testimonial_carousel':
      case 'reviews':
        return (
          <div className="p-4 relative group/carousel">
            <div className="aspect-[21/9] bg-zinc-100 rounded-2xl flex items-center justify-center text-zinc-400 overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-zinc-200/50 to-zinc-100/50">
                <span className="font-bold uppercase tracking-widest text-xs">{widget.type} Önizleme</span>
              </div>
              <div className="absolute bottom-4 flex gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                <div className="w-2 h-2 bg-zinc-300 rounded-full" />
                <div className="w-2 h-2 bg-zinc-300 rounded-full" />
              </div>
            </div>
          </div>
        );
      case 'off_canvas':
        return (
          <div className="p-4">
            <button className="px-6 py-3 border-2 border-zinc-900 rounded-full font-bold flex items-center gap-2 hover:bg-zinc-900 hover:text-white transition-all">
              <PanelRight className="w-4 h-4" />
              {props.label}
            </button>
          </div>
        );
      case 'share_buttons':
        return (
          <div className="p-4 flex gap-3">
            {props.networks.split(',').map((n: string) => (
              <button key={n} className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-blue-500 hover:text-white transition-all">
                <Share2 className="w-4 h-4" />
              </button>
            ))}
          </div>
        );
      case 'price_list':
        return (
          <div className="p-4 space-y-4">
            {props.items.split(',').map((item: string) => {
              const [name, price] = item.split(':');
              return (
                <div key={item} className="flex items-center gap-4">
                  <span className="font-bold text-zinc-800 shrink-0">{name?.trim()}</span>
                  <div className="flex-1 border-b border-dotted border-zinc-300 mb-1" />
                  <span className="font-bold text-blue-600 shrink-0">{price?.trim()}</span>
                </div>
              );
            })}
          </div>
        );
      case 'cta':
        return (
          <div className="p-10 bg-blue-600 rounded-3xl text-white flex flex-col items-center text-center gap-6">
            <div className="space-y-2">
              <h3 className="text-3xl font-black">{props.title}</h3>
              <p className="text-blue-100 opacity-80">{props.description}</p>
            </div>
            <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-black hover:scale-105 transition-transform">
              {props.buttonText}
            </button>
          </div>
        );
      case 'tabs':
        return (
          <div className="p-4 space-y-4">
            <div className="flex border-b border-zinc-200">
              {props.items.split(',').map((item: string, i: number) => (
                <button
                  key={i}
                  className={cn(
                    "px-4 py-2 text-sm font-bold border-b-2 transition-all",
                    i === (props.activeTab || 0) ? "border-blue-500 text-blue-600" : "border-transparent text-zinc-500 hover:text-zinc-700"
                  )}
                >
                  {item.split(':')[0].trim()}
                </button>
              ))}
            </div>
            <div className="p-4 bg-zinc-50 rounded-lg text-sm text-zinc-600">
              {props.items.split(',')[(props.activeTab || 0)]?.split(':')[1]?.trim()}
            </div>
          </div>
        );
      case 'accordion':
        return (
          <div className="p-4 space-y-2">
            {props.items.split(',').map((item: string, i: number) => {
              const [q, a] = item.split(':');
              return (
                <div key={i} className="border border-zinc-200 rounded-lg overflow-hidden">
                  <div className="px-4 py-3 bg-white font-bold text-sm flex justify-between items-center cursor-pointer">
                    {q?.trim()}
                    <ChevronDown className="w-4 h-4 text-zinc-400" />
                  </div>
                  {i === 0 && (
                    <div className="px-4 py-3 bg-zinc-50 text-sm text-zinc-600 border-t border-zinc-100">
                      {a?.trim()}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      case 'image_box':
        return (
          <div className="p-4 flex flex-col gap-4">
            <img src={props.image} className="w-full rounded-lg shadow-sm" />
            <div className="space-y-1">
              <h3 className="font-bold text-lg">{props.title}</h3>
              <p className="text-sm text-zinc-500">{props.description}</p>
            </div>
          </div>
        );
      case 'icon_box':
        return (
          <div className="p-4 flex gap-4">
            <div className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center shadow-sm" style={{ backgroundColor: `${props.iconColor}15`, color: props.iconColor }}>
              <Star className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-lg">{props.title}</h3>
              <p className="text-sm text-zinc-500">{props.description}</p>
            </div>
          </div>
        );
      case 'image_carousel':
        return (
          <div className="p-4">
            <div className="aspect-video bg-zinc-100 rounded-xl flex items-center justify-center relative overflow-hidden">
              <img src={props.images.split(',')[0].trim()} className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-between px-4">
                <div className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center shadow-sm"><ChevronUp className="-rotate-90 w-4 h-4" /></div>
                <div className="w-8 h-8 bg-white/80 rounded-full flex items-center justify-center shadow-sm"><ChevronUp className="rotate-90 w-4 h-4" /></div>
              </div>
            </div>
          </div>
        );
      case 'basic_gallery':
        return (
          <div className="p-4 grid gap-2" style={{ gridTemplateColumns: `repeat(${props.columns || 4}, 1fr)` }}>
            {props.images.split(',').map((img: string, i: number) => (
              <img key={i} src={img.trim()} className="w-full aspect-square object-cover rounded-md" />
            ))}
          </div>
        );
      case 'icon_list':
        return (
          <ul className="p-4 space-y-3">
            {props.items.split(',').map((item: string, i: number) => (
              <li key={i} className="flex items-center gap-3 text-sm text-zinc-600">
                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${props.iconColor}15`, color: props.iconColor }}>
                  <Check className="w-3 h-3" />
                </div>
                {item.trim()}
              </li>
            ))}
          </ul>
        );
      case 'counter':
        return (
          <div className="p-6 flex flex-col items-center text-center gap-1">
            <div className="text-4xl font-black text-blue-600">{props.number}{props.suffix}</div>
            <div className="text-sm font-bold text-zinc-500 uppercase tracking-widest">{props.title}</div>
          </div>
        );
      case 'progress_bar':
        return (
          <div className="p-4 space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-zinc-500">
              <span>{props.title}</span>
              <span>{props.percentage}%</span>
            </div>
            <div className="h-3 bg-zinc-100 rounded-full overflow-hidden">
              <div 
                className="h-full transition-all duration-500" 
                style={{ width: `${props.percentage}%`, backgroundColor: props.color }} 
              />
            </div>
          </div>
        );
      case 'testimonial':
        return (
          <div className="p-6 bg-white border border-zinc-100 rounded-2xl shadow-sm space-y-4">
            <p className="text-zinc-600 italic">"{props.content}"</p>
            <div className="flex items-center gap-3 pt-4 border-t border-zinc-50">
              <img src={props.image} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <div className="font-bold text-sm">{props.author}</div>
                <div className="text-xs text-zinc-400">{props.job}</div>
              </div>
            </div>
          </div>
        );
      case 'social_icons':
        return (
          <div className="p-4 flex flex-wrap gap-4 justify-center">
            {props.icons.split(',').map((icon: string) => (
              <div key={icon} className="w-10 h-10 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-600 hover:bg-blue-500 hover:text-white transition-all cursor-pointer">
                <Share2 className="w-5 h-5" />
              </div>
            ))}
          </div>
        );
      case 'alert':
        return (
          <div className={cn(
            "p-4 rounded-xl border flex gap-3",
            props.type === 'error' ? "bg-red-50 border-red-100 text-red-800" :
            props.type === 'warning' ? "bg-amber-50 border-amber-100 text-amber-800" :
            props.type === 'success' ? "bg-emerald-50 border-emerald-100 text-emerald-800" :
            "bg-blue-50 border-blue-100 text-blue-800"
          )}>
            <Info className="w-5 h-5 shrink-0" />
            <div className="space-y-1">
              <div className="font-bold text-sm">{props.title}</div>
              <div className="text-xs opacity-80">{props.content}</div>
            </div>
          </div>
        );
      case 'shortcode':
        return (
          <div className="p-4 bg-zinc-900 text-zinc-400 font-mono text-xs rounded-lg border border-zinc-800">
            {props.code}
          </div>
        );
      case 'html':
        return (
          <div className="p-2" dangerouslySetInnerHTML={{ __html: props.content }} />
        );
      case 'sidebar':
        return (
          <div className="p-4 space-y-6">
            <div className="space-y-4">
              <h3 className="font-bold text-sm uppercase tracking-widest text-zinc-400 border-b border-zinc-100 pb-2">{props.title}</h3>
              <div className="space-y-2">
                {props.content.split(',').map((item: string) => (
                  <div key={item} className="text-sm text-zinc-600 hover:text-blue-600 cursor-pointer py-1">{item.trim()}</div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'rating':
        return (
          <div className="p-4 flex flex-col items-center gap-2">
            <div className="flex gap-1">
              {Array.from({ length: props.max || 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  className={cn(
                    "w-5 h-5",
                    i < Math.floor(props.value) ? "fill-amber-400 text-amber-400" : "text-zinc-200"
                  )} 
                />
              ))}
            </div>
            <span className="text-xs font-bold text-zinc-400">{props.value} / {props.max}</span>
          </div>
        );
      case 'menu_cart':
        return (
          <div className="p-4 flex items-center justify-end gap-2 text-zinc-700">
            <div className="relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {props.count || 0}
              </span>
            </div>
            <span className="text-sm font-bold">₺0.00</span>
          </div>
        );
      case 'archive_products':
      case 'products':
        return (
          <div className="p-4">
            <div className="grid gap-6" style={{ gridTemplateColumns: `repeat(${props.columns || 4}, 1fr)` }}>
              {Array.from({ length: props.count || 4 }).map((_, i) => (
                <div key={i} className="group/product bg-white border border-zinc-100 rounded-xl overflow-hidden hover:shadow-xl transition-all">
                  <div className="aspect-square bg-zinc-50 relative overflow-hidden">
                    <img src={`https://picsum.photos/seed/product${i}/400/400`} className="w-full h-full object-cover group-hover/product:scale-110 transition-transform duration-500" />
                    <div className="absolute bottom-2 left-2 right-2 translate-y-12 group-hover/product:translate-y-0 transition-transform">
                      <button className="w-full py-2 bg-zinc-900 text-white text-xs font-bold rounded-lg shadow-lg">SEPETE EKLE</button>
                    </div>
                  </div>
                  <div className="p-4 space-y-1">
                    <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Kategori</div>
                    <h4 className="font-bold text-sm truncate">Örnek Ürün Adı</h4>
                    <div className="flex items-center justify-between">
                      <span className="font-black text-blue-600">₺299.99</span>
                      <div className="flex gap-0.5">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-[10px] font-bold text-zinc-400">4.5</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'archive_description':
        return (
          <div className="p-6 bg-zinc-50 border-l-4 border-zinc-900">
            <p className="text-zinc-600 text-sm leading-relaxed">{props.content}</p>
          </div>
        );
      case 'breadcrumbs':
        return (
          <div className="p-4 flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-wider">
            <span>Ana Sayfa</span>
            <ChevronRight className="w-3 h-3" />
            <span>Mağaza</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-zinc-900">Ürün Adı</span>
          </div>
        );
      case 'custom_add_to_cart':
      case 'product_add_to_cart':
        return (
          <div className="p-4 flex gap-3">
            <div className="flex border border-zinc-200 rounded-lg overflow-hidden">
              <button className="px-3 py-2 hover:bg-zinc-50">-</button>
              <input type="text" value="1" className="w-10 text-center text-sm font-bold border-x border-zinc-200" readOnly />
              <button className="px-3 py-2 hover:bg-zinc-50">+</button>
            </div>
            <button className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-black flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100">
              <ShoppingCart className="w-4 h-4" />
              {props.text}
            </button>
          </div>
        );
      case 'product_pages':
        return (
          <div className="p-4 flex justify-center gap-2">
            {[1, 2, 3].map(p => (
              <button key={p} className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all",
                p === 1 ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
              )}>{p}</button>
            ))}
          </div>
        );
      case 'product_categories':
        return (
          <div className="p-4 flex flex-wrap gap-2">
            {['Elektronik', 'Moda', 'Ev & Yaşam', 'Spor'].map(cat => (
              <button key={cat} className="px-4 py-2 bg-zinc-50 border border-zinc-200 rounded-full text-xs font-bold text-zinc-600 hover:border-blue-500 hover:text-blue-600 transition-all">
                {cat}
              </button>
            ))}
          </div>
        );
      case 'product_title':
        return <h1 className="p-4 text-3xl font-black text-zinc-900 tracking-tight">{props.title}</h1>;
      case 'product_images':
        return (
          <div className="p-4 space-y-4">
            <div className="aspect-square bg-zinc-50 rounded-2xl overflow-hidden border border-zinc-100">
              <img src={props.images.split(',')[0]} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="aspect-square bg-zinc-50 rounded-xl overflow-hidden border border-zinc-100 opacity-60 hover:opacity-100 cursor-pointer transition-opacity">
                  <img src={`https://picsum.photos/seed/thumb${i}/200/200`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        );
      case 'product_price':
        return (
          <div className="p-4 space-y-1">
            <div className="text-zinc-400 line-through text-sm">₺399.99</div>
            <div className="text-3xl font-black text-blue-600 tracking-tighter">{props.price}</div>
          </div>
        );
      case 'product_rating':
        return (
          <div className="p-4 flex items-center gap-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={cn("w-4 h-4", i < 4 ? "fill-amber-400 text-amber-400" : "text-zinc-200")} />
              ))}
            </div>
            <span className="text-xs font-bold text-zinc-400">(12 Değerlendirme)</span>
          </div>
        );
      case 'product_stock':
        return (
          <div className="p-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">{props.status} ({props.count} adet)</span>
          </div>
        );
      case 'product_meta':
        return (
          <div className="p-4 space-y-2 border-t border-zinc-100">
            <div className="text-xs text-zinc-500">
              <span className="font-bold uppercase tracking-widest text-zinc-400">SKU:</span> {props.sku}
            </div>
            <div className="text-xs text-zinc-500">
              <span className="font-bold uppercase tracking-widest text-zinc-400">Kategori:</span> {props.category}
            </div>
          </div>
        );
      case 'product_short_description':
        return <p className="p-4 text-zinc-500 text-sm leading-relaxed">{props.content}</p>;
      case 'product_data_tabs':
        return (
          <div className="p-4 space-y-6">
            <div className="flex gap-8 border-b border-zinc-100">
              {props.tabs.split(',').map((tab: string, i: number) => (
                <button key={i} className={cn(
                  "pb-3 text-xs font-bold uppercase tracking-widest border-b-2 transition-all",
                  i === 0 ? "border-zinc-900 text-zinc-900" : "border-transparent text-zinc-400 hover:text-zinc-600"
                )}>{tab.trim()}</button>
              ))}
            </div>
            <div className="text-sm text-zinc-500 leading-relaxed">
              Bu ürün en yüksek kalite standartlarında üretilmiştir. Dayanıklı malzemesi ve şık tasarımı ile günlük kullanım için idealdir.
            </div>
          </div>
        );
      case 'additional_information':
        return (
          <div className="p-4 bg-zinc-50 rounded-xl space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Ek Bilgiler</h4>
            <div className="text-sm text-zinc-600">{props.info}</div>
          </div>
        );
      case 'product_related':
      case 'upsells':
        return (
          <div className="p-4 space-y-6">
            <h3 className="text-lg font-black uppercase tracking-tight border-b border-zinc-100 pb-4">
              {widget.type === 'product_related' ? 'İlgili Ürünler' : 'Bunları da Sevebilirsiniz'}
            </h3>
            <div className="grid grid-cols-4 gap-4">
              {Array.from({ length: props.count || 4 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="aspect-square bg-zinc-50 rounded-xl overflow-hidden">
                    <img src={`https://picsum.photos/seed/rel${i}/200/200`} className="w-full h-full object-cover" />
                  </div>
                  <div className="font-bold text-xs truncate">Örnek Ürün</div>
                  <div className="font-black text-blue-600 text-xs">₺199.99</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'checkout':
        return (
          <div className="p-8 bg-white border border-zinc-200 rounded-3xl shadow-xl space-y-8">
            <div className="flex justify-between">
              {props.steps.split(',').map((step: string, i: number) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold",
                    i === 1 ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "bg-zinc-100 text-zinc-400"
                  )}>{i + 1}</div>
                  <span className={cn("text-[10px] font-bold uppercase tracking-widest", i === 1 ? "text-zinc-900" : "text-zinc-400")}>{step.trim()}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-widest">Fatura Detayları</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-10 bg-zinc-50 border border-zinc-100 rounded-lg" />
                  <div className="h-10 bg-zinc-50 border border-zinc-100 rounded-lg" />
                </div>
                <div className="h-10 bg-zinc-50 border border-zinc-100 rounded-lg" />
              </div>
              <div className="p-6 bg-zinc-50 rounded-2xl space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-widest">Siparişiniz</h4>
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-500">Ara Toplam</span>
                  <span className="font-bold">₺299.99</span>
                </div>
                <div className="flex justify-between text-lg font-black border-t border-zinc-200 pt-4">
                  <span>Toplam</span>
                  <span className="text-blue-600">₺299.99</span>
                </div>
                <button className="w-full py-4 bg-zinc-900 text-white rounded-xl font-black text-sm uppercase tracking-widest shadow-xl">ÖDEME YAP</button>
              </div>
            </div>
          </div>
        );
      case 'cart':
        return (
          <div className="p-8 space-y-8">
            <h2 className="text-3xl font-black tracking-tight">Sepetiniz</h2>
            <div className="border border-zinc-100 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-50 text-zinc-400 font-bold uppercase tracking-widest text-[10px]">
                  <tr>
                    <th className="p-4">Ürün</th>
                    <th className="p-4">Fiyat</th>
                    <th className="p-4">Adet</th>
                    <th className="p-4">Toplam</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  <tr>
                    <td className="p-4 flex items-center gap-4">
                      <div className="w-12 h-12 bg-zinc-50 rounded-lg" />
                      <span className="font-bold">Örnek Ürün</span>
                    </td>
                    <td className="p-4">₺299.99</td>
                    <td className="p-4">1</td>
                    <td className="p-4 font-bold">₺299.99</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex justify-end">
              <div className="w-80 p-6 bg-zinc-50 rounded-2xl space-y-4">
                <div className="flex justify-between text-lg font-black">
                  <span>Toplam</span>
                  <span className="text-blue-600">₺299.99</span>
                </div>
                <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-black text-sm uppercase tracking-widest shadow-lg shadow-blue-100">ÖDEMEYE GEÇ</button>
              </div>
            </div>
          </div>
        );
      case 'my_account':
        return (
          <div className="p-8 grid grid-cols-[240px_1fr] gap-12">
            <div className="space-y-2">
              {props.links.split(',').map((link: string, i: number) => (
                <button key={i} className={cn(
                  "w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all",
                  i === 0 ? "bg-zinc-900 text-white shadow-xl" : "text-zinc-500 hover:bg-zinc-50"
                )}>{link.trim()}</button>
              ))}
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-black tracking-tight">Merhaba, Kullanıcı</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">Hesap panelinizden son siparişlerinizi görüntüleyebilir, gönderim ve fatura adreslerinizi yönetebilir, şifrenizi ve hesap detaylarınızı düzenleyebilirsiniz.</p>
            </div>
          </div>
        );
      case 'purchase_summary':
        return (
          <div className="p-12 flex flex-col items-center text-center gap-8 bg-emerald-50 rounded-3xl border border-emerald-100">
            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-xl shadow-emerald-200">
              <Check className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-emerald-900">Teşekkürler!</h2>
              <p className="text-emerald-700 opacity-80 font-medium">Siparişiniz başarıyla alındı.</p>
            </div>
            <div className="grid grid-cols-4 gap-8 w-full max-w-2xl pt-8 border-t border-emerald-200/50">
              {[
                { label: 'Sipariş No', val: props.orderId },
                { label: 'Tarih', val: '19 Şubat 2026' },
                { label: 'Toplam', val: '₺299.99' },
                { label: 'Ödeme', val: 'Kredi Kartı' },
              ].map(item => (
                <div key={item.label} className="space-y-1">
                  <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{item.label}</div>
                  <div className="font-black text-emerald-900">{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'notices':
        return (
          <div className="p-4">
            <div className="bg-zinc-900 text-white p-4 rounded-xl flex items-center justify-between shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold tracking-tight">{props.message}</span>
              </div>
              <button className="text-xs font-black uppercase tracking-widest text-blue-400 hover:text-blue-300">SEPETİ GÖRÜNTÜLE</button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={handleClick}
      data-id={widget.id}
      className={cn(
        "relative group transition-all duration-200",
        isSelected && "ring-2 ring-blue-500 ring-offset-2 z-10",
        !isSelected && "hover:outline hover:outline-2 hover:outline-blue-300 hover:outline-offset-1",
        isDraggingActive && !isSelected && "outline-1 outline-dashed outline-zinc-300"
      )}
    >
      {renderContent()}

      {/* Drag Handle */}
      <div 
        {...attributes} 
        {...listeners}
        className={cn(
          "absolute left-1/2 -translate-x-1/2 bg-blue-500 text-white p-1 rounded-md cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity z-[250] shadow-md",
          widget.type === 'section' ? "-top-3" : "-top-2.5",
          isSelected && "opacity-100"
        )}
      >
        <GripVertical className="w-3 h-3" />
      </div>

      {/* Drop Indicator Lines */}
      {dropPosition === 'before' && (
        <div className="absolute -top-1 left-0 w-full h-1 bg-blue-500 z-[300] rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)] pointer-events-none animate-pulse" />
      )}
      {dropPosition === 'after' && (
        <div className="absolute -bottom-1 left-0 w-full h-1 bg-blue-500 z-[300] rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)] pointer-events-none animate-pulse" />
      )}

      {/* Label & Actions */}
      {(isSelected || (widget.type === 'section' && !isDraggingActive)) && (
        <>
          <div className={cn(
            "absolute left-0 bg-blue-500 text-white text-[10px] px-2 py-1 rounded-t-md font-bold uppercase tracking-wider z-[250] shadow-md transition-all duration-200",
            widget.type === 'section' ? "-top-6" : "-top-6",
            widget.type === 'section' && !isSelected ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          )}>
            {WIDGET_NAMES[widget.type] || widget.type}
          </div>
          <div className={cn(
            "absolute right-0 flex items-center bg-blue-500 rounded-t-md overflow-hidden z-[250] shadow-md transition-all duration-200",
            widget.type === 'section' ? "-top-6" : "-top-6",
            widget.type === 'section' && !isSelected ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          )}>
            <button 
              onClick={(e) => { e.stopPropagation(); onMoveUp?.(widget.id); }}
              className="p-1.5 hover:bg-blue-600 text-white transition-colors border-r border-blue-400"
              title="Yukarı Taşı"
            >
              <ChevronUp className="w-3 h-3" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onMoveDown?.(widget.id); }}
              className="p-1.5 hover:bg-blue-600 text-white transition-colors border-r border-blue-400"
              title="Aşağı Taşı"
            >
              <ChevronDown className="w-3 h-3" />
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete?.(widget.id); }}
              className="p-1.5 hover:bg-red-500 text-white transition-colors"
              title="Sil"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
