import { Widget } from './types';

export const findWidgetById = (widgets: Widget[], id: string): Widget | null => {
  for (const widget of widgets) {
    if (widget.id === id) return widget;
    if (widget.children) {
      const found = findWidgetById(widget.children, id);
      if (found) return found;
    }
  }
  return null;
};

export const isChildOf = (parent: Widget, childId: string): boolean => {
  if (!parent.children) return false;
  for (const child of parent.children) {
    if (child.id === childId) return true;
    if (isChildOf(child, childId)) return true;
  }
  return false;
};

export const updateWidgetInTree = (widgets: Widget[], id: string, updates: Partial<Widget>): Widget[] => {
  return widgets.map((widget) => {
    if (widget.id === id) {
      return { ...widget, ...updates };
    }
    if (widget.children) {
      return { ...widget, children: updateWidgetInTree(widget.children, id, updates) };
    }
    return widget;
  });
};

export const moveWidgetInTree = (widgets: Widget[], id: string, direction: 'up' | 'down'): Widget[] => {
  const moveInArray = (arr: Widget[]): Widget[] => {
    const index = arr.findIndex(w => w.id === id);
    if (index !== -1) {
      const newArr = [...arr];
      if (direction === 'up' && index > 0) {
        [newArr[index - 1], newArr[index]] = [newArr[index], newArr[index - 1]];
      } else if (direction === 'down' && index < arr.length - 1) {
        [newArr[index + 1], newArr[index]] = [newArr[index], newArr[index + 1]];
      }
      return newArr;
    }
    return arr.map(w => w.children ? { ...w, children: moveInArray(w.children) } : w);
  };
  return moveInArray(widgets);
};

export const removeWidgetFromTree = (widgets: Widget[], id: string): Widget[] => {
  return widgets
    .filter((widget) => widget.id !== id)
    .map((widget) => ({
      ...widget,
      children: widget.children ? removeWidgetFromTree(widget.children, id) : undefined,
    }));
};

export const generateId = () => Math.random().toString(36).substr(2, 9);

export const insertWidgetIntoTree = (widgets: Widget[], widget: Widget, overId: string, position: 'before' | 'after' | 'inside'): Widget[] => {
  if (position === 'inside') {
    return widgets.map(w => {
      if (w.id === overId) {
        return { ...w, children: [...(w.children || []), widget] };
      }
      if (w.children) {
        return { ...w, children: insertWidgetIntoTree(w.children, widget, overId, position) };
      }
      return w;
    });
  }

  const result: Widget[] = [];
  let found = false;

  for (const w of widgets) {
    if (w.id === overId) {
      found = true;
      if (position === 'before') result.push(widget);
      result.push(w);
      if (position === 'after') result.push(widget);
    } else {
      const newW = { ...w };
      if (w.children) {
        const newChildren = insertWidgetIntoTree(w.children, widget, overId, position);
        // Check if insertion happened in children
        if (newChildren.length > w.children.length) {
           found = true;
        }
        newW.children = newChildren;
      }
      result.push(newW);
    }
  }
  return result;
};
