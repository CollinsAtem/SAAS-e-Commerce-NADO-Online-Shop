'use server'

import { adminSupabase } from '@/lib/supabase/admin'

export async function getProductPageData(id: number) {
  const [productRes, variantsRes, specsRes] = await Promise.all([
    adminSupabase.from('products').select('*, categories(slug, name_en, name_fr)').eq('id', id).single(),
    adminSupabase.from('product_variants').select('*').eq('product_id', id),
    adminSupabase.from('product_specs').select('*').eq('product_id', id).order('sort_order'),
  ])

  if (productRes.error || !productRes.data) return null

  const slug = productRes.data.categories?.slug
  const relatedRes = slug
    ? await adminSupabase
        .from('products')
        .select('id, name, tagline, price_fcfa, badge, image_url, alt, rating, categories!inner(slug)')
        .eq('is_active', true)
        .eq('categories.slug', slug)
        .neq('id', id)
        .limit(4)
    : { data: [] }

  return {
    product:  productRes.data,
    variants: variantsRes.data ?? [],
    specs:    specsRes.data ?? [],
    related:  relatedRes.data ?? [],
  }
}
