'use server'

import { adminSupabase } from '@/lib/supabase/admin'

export async function getProfile(userId: string) {
  const { data } = await adminSupabase
    .from('profiles')
    .select('full_name, phone')
    .eq('id', userId)
    .single()
  return data
}

export async function saveProfile(userId: string, data: { full_name: string; phone: string }) {
  const { error } = await adminSupabase
    .from('profiles')
    .upsert({ id: userId, full_name: data.full_name, phone: data.phone })
  return !error
}

export async function getOrdersCount(userId: string) {
  const { count } = await adminSupabase
    .from('orders')
    .select('id', { count: 'exact', head: true })
    .eq('user_id', userId)
  return count ?? 0
}
