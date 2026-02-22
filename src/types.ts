export type WidgetType = 
  | 'section' 
  | 'column' 
  | 'text' 
  | 'image' 
  | 'button' 
  | 'spacer' 
  | 'heading'
  | 'video'
  | 'google_maps'
  | 'icon_card'
  | 'form'
  | 'search'
  | 'blog_posts'
  | 'menu'
  | 'loop_grid'
  | 'loop_carousel'
  | 'gallery'
  | 'price_card'
  | 'price_list'
  | 'cta'
  | 'media_carousel'
  | 'carousel'
  | 'off_canvas'
  | 'countdown'
  | 'share_buttons'
  | 'blockquote'
  | 'slides'
  | 'testimonial_carousel'
  | 'reviews'
  | 'tabs'
  | 'accordion'
  | 'image_box'
  | 'icon_box'
  | 'image_carousel'
  | 'basic_gallery'
  | 'icon_list'
  | 'counter'
  | 'progress_bar'
  | 'testimonial'
  | 'social_icons'
  | 'alert'
  | 'shortcode'
  | 'html'
  | 'sidebar'
  | 'rating'
  | 'menu_cart'
  | 'archive_products'
  | 'archive_description'
  | 'products'
  | 'breadcrumbs'
  | 'custom_add_to_cart'
  | 'product_pages'
  | 'product_categories'
  | 'product_title'
  | 'product_images'
  | 'product_price'
  | 'product_add_to_cart'
  | 'product_rating'
  | 'product_stock'
  | 'product_meta'
  | 'product_short_description'
  | 'product_data_tabs'
  | 'additional_information'
  | 'product_related'
  | 'upsells'
  | 'checkout'
  | 'cart'
  | 'my_account'
  | 'purchase_summary'
  | 'notices';

export interface Widget {
  id: string;
  type: WidgetType;
  props: Record<string, any>;
  children?: Widget[];
}

export interface Page {
  id: string;
  title: string;
  slug: string;
  updatedAt: string;
  status: 'published' | 'draft';
  widgets: Widget[];
  seo?: {
    title: string;
    description: string;
    keywords: string;
  };
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  author: string;
  category: string;
  tags: string[];
  date: string;
  status: 'Yayında' | 'Taslak';
  featuredImage?: string;
  widgets: Widget[];
  seo?: {
    title: string;
    description: string;
    keywords: string;
  };
}

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[]; // For select, radio
}

export interface Form {
  id: number;
  name: string;
  submissions: number;
  lastSubmission: string;
  status: 'Aktif' | 'Pasif';
  fields: FormField[];
}

export interface Product {
  id: number;
  name: string;
  sku: string;
  price: string;
  stock: number;
  category: string;
  rating: number;
  description?: string;
  image?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Aktif' | 'Pasif';
  avatar?: string;
}

export interface Template {
  id: string;
  title: string;
  type: 'header' | 'footer' | 'section' | 'single' | 'archive';
  updatedAt: string;
  widgets: Widget[];
}

export type View = 'admin' | 'editor' | 'form-editor' | 'product-editor';
export type AdminTab = 
  | 'dashboard' 
  | 'posts' 
  | 'pages' 
  | 'media' 
  | 'comments' 
  | 'forms' 
  | 'ecommerce' 
  | 'products' 
  | 'shipping'
  | 'coupons'
  | 'analytics'
  | 'themes' 
  | 'templates'
  | 'plugins' 
  | 'users' 
  | 'settings' 
  | 'profile'
  | `plugin-${string}`;
