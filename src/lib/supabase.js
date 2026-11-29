import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vqaedebcphbphxbvzvzu.supabase.co'
const supabaseAnonKey = 'sb_publishable_qOZrdbt_pAnSzJsA07y2hw_teOcPhSB'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
