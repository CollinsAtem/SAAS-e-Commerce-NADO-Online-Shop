'use server'

import { adminSupabase } from '@/lib/supabase/admin'

export async function getOrders(userId: string) {
  const { data } = await adminSupabase
    .from('orders')
    .select('*, order_items(qty, price_at_purchase, products(id, name, image_url, alt))')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  return data ?? []
}

export async function cancelOrder(dbId: number) {
  const { error } = await adminSupabase
    .from('orders')
    .update({ status: 'cancelled' })
    .eq('id', dbId)
  return !error
}
