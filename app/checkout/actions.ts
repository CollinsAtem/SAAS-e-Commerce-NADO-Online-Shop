'use server'

import { adminSupabase } from '@/lib/supabase/admin'

export async function placeOrder(params: {
  userId: string
  shippingAddress: Record<string, string>
  paymentMethod: string
  subtotal: number
  shippingCost: number
  tax: number
  total: number
  items: { productId: number; qty: number; price: number }[]
}): Promise<number | null> {
  const { data: order, error } = await adminSupabase
    .from('orders')
    .insert({
      user_id: params.userId,
      status: 'pending',
      shipping_address: params.shippingAddress,
      payment_method: params.paymentMethod,
      subtotal: params.subtotal,
      shipping_cost: params.shippingCost,
      tax: params.tax,
      total: params.total,
    })
    .select('id')
    .single()

  if (error || !order) return null

  await adminSupabase.from('order_items').insert(
    params.items.map(i => ({
      order_id: order.id,
      product_id: i.productId,
      qty: i.qty,
      price_at_purchase: i.price,
    }))
  )

  return order.id as number
}
