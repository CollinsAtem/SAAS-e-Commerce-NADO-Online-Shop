'use server'

import { adminSupabase } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'

/* ── Dashboard reads ─────────────────────────────────────────────── */

export async function getAdminStats() {
  const [ordersRes, productsRes, usersRes, catsRes] = await Promise.all([
    adminSupabase.from('orders').select('total', { count: 'exact' }),
    adminSupabase.from('products').select('id', { count: 'exact' }).eq('is_active', true),
    adminSupabase.from('profiles').select('id', { count: 'exact' }),
    adminSupabase.from('categories').select('id', { count: 'exact' }),
  ])
  // Postgres numeric columns come back as strings — coerce before adding
  const revenue = (ordersRes.data ?? []).reduce((s: number, o: any) => s + Number(o.total ?? 0), 0)
  return {
    orders: ordersRes.count ?? 0,
    revenue,
    products: productsRes.count ?? 0,
    users: usersRes.count ?? 0,
    categories: catsRes.count ?? 0,
  }
}

/* Fetches profiles for a list of orders and merges them in.
   Avoids Supabase join syntax which requires an explicit FK in the schema. */
async function attachProfiles(orders: any[]) {
  if (!orders.length) return orders
  const ids = [...new Set(orders.map((o: any) => o.user_id).filter(Boolean))]
  if (!ids.length) return orders.map((o: any) => ({ ...o, profiles: null }))
  const { data: profs } = await adminSupabase
    .from('profiles').select('id, full_name').in('id', ids)
  const map: Record<string, any> = Object.fromEntries(
    (profs ?? []).map((p: any) => [p.id, p])
  )
  return orders.map((o: any) => ({
    ...o,
    profiles: o.user_id ? (map[o.user_id] ?? null) : null,
  }))
}

export async function getRecentOrders() {
  const { data, error } = await adminSupabase
    .from('orders')
    .select('id, created_at, status, total, user_id')
    .order('created_at', { ascending: false })
    .limit(6)
  if (error) console.error('[getRecentOrders]', error.message)
  return attachProfiles(data ?? [])
}

/* ── Products ─────────────────────────────────────────────────────── */

export async function getAdminProducts() {
  const { data } = await adminSupabase
    .from('products')
    .select('id, name, tagline, price_fcfa, badge, image_url, alt, brand, subcategory, is_active, sort_order, category_id, rating, categories(name_en)')
    .order('sort_order')
  return (data ?? []) as any[]
}

export async function getAdminCategoriesSelect() {
  const { data } = await adminSupabase.from('categories').select('id, name_en').order('sort_order')
  return (data ?? []) as { id: number; name_en: string }[]
}

export async function saveProduct(form: Record<string, unknown>, id?: number) {
  const payload = { ...form, badge: form.badge || null }
  if (id) {
    const { error } = await adminSupabase.from('products').update(payload).eq('id', id)
    if (error) throw new Error(error.message)
  } else {
    const { error } = await adminSupabase.from('products').insert(payload)
    if (error) throw new Error(error.message)
  }
  revalidatePath('/')
  revalidatePath('/categories')
  revalidatePath('/products')
}

export async function hideProduct(id: number) {
  const { error } = await adminSupabase.from('products').update({ is_active: false }).eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/categories')
}

/* ── Categories ───────────────────────────────────────────────────── */

export async function getAdminCategories() {
  const { data } = await adminSupabase.from('categories').select('*').order('sort_order')
  return (data ?? []) as any[]
}

export async function saveCategory(form: Record<string, unknown>, id?: number) {
  const payload = {
    ...form,
    description_en: form.description_en || null,
    description_fr: form.description_fr || null,
    image_url: form.image_url || null,
  }
  if (id) {
    const { error } = await adminSupabase.from('categories').update(payload).eq('id', id)
    if (error) throw new Error(error.message)
  } else {
    const { error } = await adminSupabase.from('categories').insert(payload)
    if (error) throw new Error(error.message)
  }
  revalidatePath('/')
  revalidatePath('/categories')
}

export async function deleteCategory(id: number) {
  const { error } = await adminSupabase.from('categories').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/categories')
}

/* ── Orders ───────────────────────────────────────────────────────── */

export async function getOrderDetail(orderId: number) {
  const { data: order, error } = await adminSupabase
    .from('orders')
    .select('id, created_at, status, total, subtotal, shipping_cost, tax, shipping_address, payment_method, user_id')
    .eq('id', orderId)
    .single()

  if (error || !order) throw new Error(error?.message ?? 'Order not found')

  // Items (separate query — avoids relying on FK join syntax)
  const { data: rawItems } = await adminSupabase
    .from('order_items')
    .select('id, qty, price_at_purchase, product_id')
    .eq('order_id', orderId)

  const productIds = (rawItems ?? []).map((i: any) => i.product_id).filter(Boolean)
  const { data: products } = productIds.length
    ? await adminSupabase.from('products').select('id, name, image_url').in('id', productIds)
    : { data: [] }
  const prodMap: Record<number, any> = Object.fromEntries((products ?? []).map((p: any) => [p.id, p]))

  // Customer profile
  const { data: profile } = order.user_id
    ? await adminSupabase.from('profiles').select('full_name, phone').eq('id', order.user_id).single()
    : { data: null }

  return {
    ...order,
    profile: profile ?? null,
    items: (rawItems ?? []).map((i: any) => ({ ...i, product: prodMap[i.product_id] ?? null })),
  }
}

export async function getAdminOrders() {
  const { data, error } = await adminSupabase
    .from('orders')
    .select('id, created_at, status, total, shipping_address, user_id')
    .order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return attachProfiles(data ?? [])
}

export async function updateOrderStatus(id: number, status: string) {
  const { error } = await adminSupabase.from('orders').update({ status }).eq('id', id)
  if (error) throw new Error(error.message)
}

/* ── Users ────────────────────────────────────────────────────────── */

export async function getAdminUsers() {
  const { data } = await adminSupabase
    .from('profiles')
    .select('id, full_name, phone, created_at')
    .order('created_at', { ascending: false })
  return (data ?? []) as any[]
}

export async function createUser(email: string, password: string) {
  const { data, error } = await adminSupabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  })
  if (error) throw new Error(error.message)
  return data
}
