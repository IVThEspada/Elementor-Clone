import React from 'react';
import { WIDGET_CATEGORIES, AVAILABLE_WIDGETS } from '../constants';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

import { WidgetType } from '../types';

interface DraggableSidebarItemProps {
  widget: typeof AVAILABLE_WIDGETS[0];
  onDoubleClick?: (type: WidgetType) => void;
}

const DraggableSidebarItem: React.FC<DraggableSidebarItemProps> = ({ widget, onDoubleClick }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `sidebar-${widget.type}`,
    data: {
      type: widget.type,
      isSidebarItem: true,
    },
  });

  const style = {
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      onDoubleClick={() => onDoubleClick?.(widget.type as WidgetType)}
      style={style}
      className="flex flex-col items-center justify-center p-4 bg-white border border-zinc-200 rounded-xl cursor-grab hover:border-blue-500 hover:shadow-sm transition-all group select-none"
    >
      <widget.icon className="w-6 h-6 mb-2 text-zinc-500 group-hover:text-blue-500" />
      <span className="text-xs font-medium text-zinc-600 group-hover:text-blue-600 text-center">{widget.label}</span>
    </div>
  );
};

interface SidebarProps {
  onAddWidget?: (type: WidgetType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onAddWidget }) => {
  return (
    <div className="space-y-8">
      {WIDGET_CATEGORIES.map((category) => (
        <div key={category.id} className="space-y-3">
          <h3 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest px-1">
            {category.label}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {category.widgets.map((widget) => (
              <DraggableSidebarItem 
                key={widget.type} 
                widget={widget} 
                onDoubleClick={onAddWidget}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
