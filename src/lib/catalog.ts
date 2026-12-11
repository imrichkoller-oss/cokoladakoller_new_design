import type { RowDataPacket } from "mysql2/promise";
import { ensureDatabaseReady, getPool } from "./db";
import type {
  Category,
  Coupon,
  Order,
  OrderItem,
  PaymentMethod,
  Product,
  ShippingMethod,
} from "./types";

function mapProductRow(row: RowDataPacket): Product {
  let gallery: string[] = [];
  if (row.gallery_json) {
    try {
      const parsed = JSON.parse(String(row.gallery_json));
      if (Array.isArray(parsed)) gallery = parsed.filter(Boolean);
    } catch {
      gallery = [];
    }
  }
  if (!gallery.length && row.image_url) {
    gallery = [String(row.image_url)];
  }
  return {
    id: Number(row.id),
    sku: String(row.sku || ""),
    slug: String(row.slug),
    name: String(row.name),
    short_description: row.short_description ? String(row.short_description) : null,
    description: row.description ? String(row.description) : null,
    ingredients: row.ingredients ? String(row.ingredients) : null,
    cocoa_percentage: row.cocoa_percentage ? String(row.cocoa_percentage) : null,
    weight_grams: Number(row.weight_grams || 100),
    price: Number(row.price),
    compare_at_price: row.compare_at_price != null ? Number(row.compare_at_price) : null,
    category_id: Number(row.category_id),
    category_name: row.category_name ? String(row.category_name) : undefined,
    category_slug: row.category_slug ? String(row.category_slug) : undefined,
    image_url: row.image_url ? String(row.image_url) : null,
    gallery,
    stock_qty: Number(row.stock_qty ?? 0),
    in_stock: Boolean(row.in_stock),
    is_featured: Boolean(row.is_featured),
    is_gift_box: Boolean(row.is_gift_box),
    is_active: Boolean(row.is_active),
    sort_order: Number(row.sort_order ?? 0),
  };
}

export async function getCategories(includeInactive = false): Promise<Category[]> {
  await ensureDatabaseReady();
  const pool = getPool();
  const where = includeInactive ? "" : "WHERE c.is_active = 1";
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT c.*, COUNT(CASE WHEN p.is_active = 1 THEN 1 END) AS product_count
     FROM categories c
     LEFT JOIN products p ON p.category_id = c.id
     ${where}
     GROUP BY c.id
     ORDER BY c.sort_order ASC, c.id ASC`
  );
  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    name: String(r.name),
    subtitle: r.subtitle ? String(r.subtitle) : null,
    description: r.description ? String(r.description) : null,
    accent_color: String(r.accent_color || "#C6A26B"),
    sort_order: Number(r.sort_order || 0),
    is_active: Number(r.is_active),
    product_count: Number(r.product_count || 0),
  }));
}

export async function getProducts(options?: {
  categorySlug?: string;
  featuredOnly?: boolean;
  search?: string;
  includeInactive?: boolean;
  sort?: string;
}): Promise<Product[]> {
  await ensureDatabaseReady();
  const pool = getPool();
  const conditions: string[] = [];
  const params: (string | number)[] = [];

  if (!options?.includeInactive) {
    conditions.push("p.is_active = 1");
  }
  if (options?.categorySlug && options.categorySlug !== "all") {
    conditions.push("c.slug = ?");
    params.push(options.categorySlug);
  }
  if (options?.featuredOnly) {
    conditions.push("p.is_featured = 1");
  }
  if (options?.search && options.search.trim()) {
    const q = `%${options.search.trim()}%`;
    conditions.push("(p.name LIKE ? OR p.description LIKE ? OR p.ingredients LIKE ? OR p.sku LIKE ?)");
    params.push(q, q, q, q);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  let orderBy = "ORDER BY p.sort_order ASC, p.id ASC";
  if (options?.sort === "price_asc") orderBy = "ORDER BY p.price ASC, p.name ASC";
  else if (options?.sort === "price_desc") orderBy = "ORDER BY p.price DESC, p.name ASC";
  else if (options?.sort === "name_asc") orderBy = "ORDER BY p.name ASC";

  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p
     JOIN categories c ON c.id = p.category_id
     ${whereClause}
     ${orderBy}`,
    params
  );

  return rows.map(mapProductRow);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  await ensureDatabaseReady();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p
     JOIN categories c ON c.id = p.category_id
     WHERE p.slug = ? AND p.is_active = 1
     LIMIT 1`,
    [slug]
  );
  return rows.length ? mapProductRow(rows[0]) : null;
}

export async function getProductById(id: number): Promise<Product | null> {
  await ensureDatabaseReady();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p
     JOIN categories c ON c.id = p.category_id
     WHERE p.id = ?
     LIMIT 1`,
    [id]
  );
  return rows.length ? mapProductRow(rows[0]) : null;
}

export async function getShippingMethods(includeInactive = false): Promise<ShippingMethod[]> {
  await ensureDatabaseReady();
  const pool = getPool();
  const where = includeInactive ? "" : "WHERE is_active = 1";
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM shipping_methods ${where} ORDER BY sort_order ASC, id ASC`
  );
  return rows.map((r) => ({
    id: Number(r.id),
    code: String(r.code),
    name: String(r.name),
    description: r.description ? String(r.description) : null,
    price: Number(r.price),
    free_above: r.free_above != null ? Number(r.free_above) : null,
    estimated_days: String(r.estimated_days || "2–5 pracovných dní"),
    is_pickup: Boolean(r.is_pickup),
    is_active: Boolean(r.is_active),
    sort_order: Number(r.sort_order || 0),
  }));
}

export async function getPaymentMethods(includeInactive = false): Promise<PaymentMethod[]> {
  await ensureDatabaseReady();
  const pool = getPool();
  const where = includeInactive ? "" : "WHERE is_active = 1";
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM payment_methods ${where} ORDER BY sort_order ASC, id ASC`
  );
  return rows.map((r) => ({
    id: Number(r.id),
    code: String(r.code),
    name: String(r.name),
    description: r.description ? String(r.description) : null,
    instructions: r.instructions ? String(r.instructions) : null,
    fee: Number(r.fee),
    only_pickup: Boolean(r.only_pickup),
    exclude_pickup: Boolean(r.exclude_pickup),
    is_active: Boolean(r.is_active),
    sort_order: Number(r.sort_order || 0),
  }));
}

export async function getCoupons(): Promise<Coupon[]> {
  await ensureDatabaseReady();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM coupons ORDER BY created_at DESC, id DESC`
  );
  return rows.map((r) => ({
    id: Number(r.id),
    code: String(r.code),
    description: r.description ? String(r.description) : null,
    discount_type: r.discount_type === "fixed" ? "fixed" : "percent",
    discount_value: Number(r.discount_value),
    min_order_amount: Number(r.min_order_amount || 0),
    max_uses: r.max_uses != null ? Number(r.max_uses) : null,
    used_count: Number(r.used_count || 0),
    expires_at: r.expires_at ? new Date(r.expires_at).toISOString() : null,
    is_active: Boolean(r.is_active),
  }));
}

function mapOrderRow(r: RowDataPacket, items?: OrderItem[]): Order {
  return {
    id: Number(r.id),
    order_number: String(r.order_number),
    variable_symbol: String(r.variable_symbol),
    access_token: r.access_token ? String(r.access_token) : undefined,
    status: r.status,
    payment_status: r.payment_status,
    customer_name: String(r.customer_name),
    customer_email: String(r.customer_email),
    customer_phone: String(r.customer_phone),
    company_name: r.company_name ? String(r.company_name) : null,
    company_ico: r.company_ico ? String(r.company_ico) : null,
    company_dic: r.company_dic ? String(r.company_dic) : null,
    company_ic_dph: r.company_ic_dph ? String(r.company_ic_dph) : null,
    shipping_street: String(r.shipping_street || ""),
    shipping_city: String(r.shipping_city || ""),
    shipping_zip: String(r.shipping_zip || ""),
    shipping_country: String(r.shipping_country || "Slovenská republika"),
    shipping_method_id: r.shipping_method_id != null ? Number(r.shipping_method_id) : null,
    shipping_method_name: String(r.shipping_method_name),
    shipping_price: Number(r.shipping_price),
    payment_method_id: r.payment_method_id != null ? Number(r.payment_method_id) : null,
    payment_method_code: r.payment_method_code ? String(r.payment_method_code) : null,
    payment_method_name: String(r.payment_method_name),
    payment_fee: Number(r.payment_fee),
    gift_wrapping: Boolean(r.gift_wrapping),
    gift_wrapping_fee: Number(r.gift_wrapping_fee),
    gift_note: r.gift_note ? String(r.gift_note) : null,
    coupon_code: r.coupon_code ? String(r.coupon_code) : null,
    discount_amount: Number(r.discount_amount),
    subtotal: Number(r.subtotal),
    vat_rate: Number(r.vat_rate),
    vat_amount: Number(r.vat_amount),
    total: Number(r.total),
    customer_note: r.customer_note ? String(r.customer_note) : null,
    admin_note: r.admin_note ? String(r.admin_note) : null,
    created_at: new Date(r.created_at).toISOString(),
    updated_at: new Date(r.updated_at).toISOString(),
    items,
  };
}

export async function getOrderByNumber(orderNumber: string): Promise<Order | null> {
  await ensureDatabaseReady();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM orders WHERE order_number = ? LIMIT 1`,
    [orderNumber]
  );
  if (!rows.length) return null;
  const orderRow = rows[0];
  const [itemRows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC`,
    [orderRow.id]
  );
  const items: OrderItem[] = itemRows.map((it) => ({
    id: Number(it.id),
    order_id: Number(it.order_id),
    product_id: it.product_id != null ? Number(it.product_id) : null,
    product_sku: String(it.product_sku || ""),
    product_name: String(it.product_name),
    product_image: it.product_image ? String(it.product_image) : null,
    unit_price: Number(it.unit_price),
    quantity: Number(it.quantity),
    line_total: Number(it.line_total),
  }));
  return mapOrderRow(orderRow, items);
}

export async function getOrderById(id: number): Promise<Order | null> {
  await ensureDatabaseReady();
  const pool = getPool();
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM orders WHERE id = ? LIMIT 1`,
    [id]
  );
  if (!rows.length) return null;
  const orderRow = rows[0];
  const [itemRows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC`,
    [orderRow.id]
  );
  const items: OrderItem[] = itemRows.map((it) => ({
    id: Number(it.id),
    order_id: Number(it.order_id),
    product_id: it.product_id != null ? Number(it.product_id) : null,
    product_sku: String(it.product_sku || ""),
    product_name: String(it.product_name),
    product_image: it.product_image ? String(it.product_image) : null,
    unit_price: Number(it.unit_price),
    quantity: Number(it.quantity),
    line_total: Number(it.line_total),
  }));
  return mapOrderRow(orderRow, items);
}

export async function getAllOrders(statusFilter?: string): Promise<Order[]> {
  await ensureDatabaseReady();
  const pool = getPool();
  const where = statusFilter && statusFilter !== "all" ? "WHERE status = ?" : "";
  const params = statusFilter && statusFilter !== "all" ? [statusFilter] : [];
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM orders ${where} ORDER BY created_at DESC, id DESC`,
    params
  );
  if (!rows.length) return [];
  const ids = rows.map((r) => Number(r.id));
  const [itemRows] = await pool.query<RowDataPacket[]>(
    `SELECT * FROM order_items WHERE order_id IN (${ids.map(() => "?").join(",")}) ORDER BY id ASC`,
    ids
  );
  const itemsByOrder = new Map<number, OrderItem[]>();
  for (const it of itemRows) {
    const oid = Number(it.order_id);
    if (!itemsByOrder.has(oid)) itemsByOrder.set(oid, []);
    itemsByOrder.get(oid)!.push({
      id: Number(it.id),
      order_id: oid,
      product_id: it.product_id != null ? Number(it.product_id) : null,
      product_sku: String(it.product_sku || ""),
      product_name: String(it.product_name),
      product_image: it.product_image ? String(it.product_image) : null,
      unit_price: Number(it.unit_price),
      quantity: Number(it.quantity),
      line_total: Number(it.line_total),
    });
  }
  return rows.map((r) => mapOrderRow(r, itemsByOrder.get(Number(r.id)) || []));
}
