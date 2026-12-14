import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gczlonojctopfzzqfehq.supabase.co'
const supabaseKey = 'sb_publishable_1esIjn1bvwzwvRH-1ryy8A_16tP9F0A'

export const supabase = createClient(supabaseUrl, supabaseKey)