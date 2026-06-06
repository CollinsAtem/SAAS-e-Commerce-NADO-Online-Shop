'use server'

import { adminSupabase } from '@/lib/supabase/admin'

export async function getWishlistProducts(ids: number[]) {
  if (ids.length === 0) return []
  const { data, error } = await adminSupabase
    .from('products')
    .select('id, name, tagline, price_fcfa, badge, image_url, alt, rating')
    .in('id', ids)
  if (error) { console.error('getWishlistProducts:', error.message); return [] }
  return data ?? []
}
