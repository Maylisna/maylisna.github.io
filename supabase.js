
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const supabaseUrl = 'https://utrpzzzfevwuifohblmw.supabase.co';

const supabaseKey = 'sb_publishable_8rRgo4bnxUYAOqSD-X_hAQ_v10GH4h2';

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
