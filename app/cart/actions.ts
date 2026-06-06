'use server'

import { adminSupabase } from '@/lib/supabase/admin'

export async function getCartProducts(ids: number[]) {
  if (ids.length === 0) return []
  const { data, error } = await adminSupabase
    .from('products')
    .select('id, name, tagline, brand, price_fcfa, badge, image_url, alt')
    .in('id', ids)
  if (error) { console.error('getCartProducts:', error.message); return [] }
  return data ?? []
}
