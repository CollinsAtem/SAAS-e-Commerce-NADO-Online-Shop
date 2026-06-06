import { adminSupabase } from '@/lib/supabase/admin'

// ─── Home page products (5 featured) ─────────────────────────────────────────
export async function getHomeProducts() {
  const { data, error } = await adminSupabase
    .from('products')
    .select('id, name, tagline, price_fcfa, badge, image_url, alt')
    .eq('is_active', true)
    .order('sort_order')
    .limit(5)
  if (error) { console.error('getHomeProducts:', error.message); return [] }
  return data ?? []
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
export async function getTestimonials() {
  const { data, error } = await adminSupabase
    .from('testimonials')
    .select('*')
    .order('sort_order')
  if (error) { console.error('getTestimonials:', error.message); return [] }
  return data ?? []
}

// ─── All products for a category slug ────────────────────────────────────────
export async function getProductsByCategory(slug: string) {
  const { data, error } = await adminSupabase
    .from('products')
    .select('id, name, tagline, price_fcfa, badge, image_url, alt, brand, subcategory, rating, categories!inner(slug)')
    .eq('is_active', true)
    .eq('categories.slug', slug)
    .order('sort_order')
  if (error) { console.error('getProductsByCategory:', error.message); return [] }
  return data ?? []
}

// ─── All active products (for categories page) ────────────────────────────────
export async function getAllProducts() {
  const { data, error } = await adminSupabase
    .from('products')
    .select('id, name, tagline, price_fcfa, badge, image_url, alt, brand, subcategory, rating, category_id, categories(slug)')
    .eq('is_active', true)
    .order('sort_order')
  if (error) { console.error('getAllProducts:', error.message); return [] }
  return data ?? []
}

// ─── Single product with variants + specs ────────────────────────────────────
export async function getProductDetail(id: number) {
  const [productRes, variantsRes, specsRes] = await Promise.all([
    adminSupabase.from('products').select('*, categories(slug, name_en, name_fr)').eq('id', id).single(),
    adminSupabase.from('product_variants').select('*').eq('product_id', id),
    adminSupabase.from('product_specs').select('*').eq('product_id', id).order('sort_order'),
  ])
  if (productRes.error) return null
  return {
    product: productRes.data,
    variants: variantsRes.data ?? [],
    specs: specsRes.data ?? [],
  }
}

// ─── Categories list ──────────────────────────────────────────────────────────
export async function getCategories() {
  const { data, error } = await adminSupabase
    .from('categories')
    .select('*')
    .order('sort_order')
  if (error) { console.error('getCategories:', error.message); return [] }
  return data ?? []
}
