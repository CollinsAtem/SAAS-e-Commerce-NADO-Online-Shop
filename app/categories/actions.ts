'use server'

import { adminSupabase } from '@/lib/supabase/admin'

export async function getCategoriesPageData() {
  const [{ data: cats }, { data: prods }] = await Promise.all([
    adminSupabase
      .from('categories')
      .select('id, slug, name_en, name_fr, description_en, description_fr, image_url')
      .order('sort_order'),
    adminSupabase
      .from('products')
      .select('id, name, tagline, price_fcfa, badge, image_url, alt, brand, subcategory, rating, categories(slug)')
      .eq('is_active', true)
      .order('sort_order'),
  ])
  return { cats: cats ?? [], prods: prods ?? [] }
}
