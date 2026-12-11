export interface Category {
  id: number;
  slug: string;
  name: string;
  subtitle: string | null;
  description: string | null;
  accent_color: string;
  sort_order: number;
  is_active: number;
  product_count?: number;
}

export interface Product {
  id: number;
  sku: string;
  slug: string;
  name: string;
  short_description: string | null;
  description: string | null;
  ingredients: string | null;
  cocoa_percentage: string | null;
  weight_grams: number;
  price: number;
  compare_at_price: number | null;
  category_id: number;
  category_name?: string;
  category_slug?: string;
  image_url: string | null;
  gallery: string[];
  stock_qty: number;
  in_stock: boolean;
  is_featured: boolean;
  is_gift_box: boolean;
  is_active: boolean;
  sort_order: number;
}

export interface ShippingMethod {
  id: number;
  code: string;
  name: string;
  description: string | null;
  price: number;
  free_above: number | null;
  estimated_days: string;
  is_pickup: boolean;
  is_active: boolean;
  sort_order: number;
}

export interface PaymentMethod {
  id: number;
  code: string;
  name: string;
  description: string | null;
  instructions: string | null;
  fee: number;
  only_pickup: boolean;
  exclude_pickup: boolean;
  is_active: boolean;
  sort_order: number;
}

export interface Coupon {
  id: number;
  code: string;
  description: string | null;
  discount_type: "percent" | "fixed";
  discount_value: number;
  min_order_amount: number;
  max_uses: number | null;
  used_count: number;
  expires_at: string | null;
  is_active: boolean;
}

export type OrderStatus =
  | "new"
  | "confirmed"
  | "preparing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "unpaid" | "paid" | "refunded";

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number | null;
  product_sku: string;
  product_name: string;
  product_image: string | null;
  unit_price: number;
  quantity: number;
  line_total: number;
}

export interface Order {
  id: number;
  order_number: string;
  variable_symbol: string;
  access_token?: string;
  status: OrderStatus;
  payment_status: PaymentStatus;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  company_name: string | null;
  company_ico: string | null;
  company_dic: string | null;
  company_ic_dph: string | null;
  shipping_street: string;
  shipping_city: string;
  shipping_zip: string;
  shipping_country: string;
  shipping_method_id: number | null;
  shipping_method_name: string;
  shipping_price: number;
  payment_method_id: number | null;
  payment_method_code: string | null;
  payment_method_name: string;
  payment_fee: number;
  gift_wrapping: boolean;
  gift_wrapping_fee: number;
  gift_note: string | null;
  coupon_code: string | null;
  discount_amount: number;
  subtotal: number;
  vat_rate: number;
  vat_amount: number;
  total: number;
  customer_note: string | null;
  admin_note: string | null;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface StoreSettings {
  min_order_amount: number;
  free_shipping_threshold: number;
  gift_wrapping_enabled: boolean;
  gift_wrapping_price: number;
  gift_wrapping_label: string;
  vat_rate: number;
  bank_iban: string;
  bank_bic: string;
  bank_recipient: string;
  heat_notice_enabled: boolean;
  heat_notice_text: string;
  contact_email: string;
  contact_phone: string;
}

export interface CartItem {
  productId: number;
  slug: string;
  sku: string;
  name: string;
  price: number;
  weight_grams: number;
  image_url: string;
  category_name: string;
  quantity: number;
}
