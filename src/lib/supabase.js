import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL || 'https://vqaedebcphbphxbvzvzu.supabase.co'
const supabaseAnonKey = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_qOZrdbt_pAnSzJsA07y2hw_teOcPhSB'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
