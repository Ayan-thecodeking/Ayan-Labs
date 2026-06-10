import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY; // The env file had NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY earlier

if (!supabaseUrl || !supabaseAnonKey) {
  console.log('Missing env variables', { supabaseUrl, supabaseAnonKey });
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkData() {
  const { data: logs, error: lError } = await supabase.from('build_logs').select('*');
  console.log('Logs count:', logs?.length, 'Error:', lError);

  const { data: feedback, error: fError } = await supabase.from('feedback_items').select('*');
  console.log('Feedback count:', feedback?.length, 'Error:', fError);
}

checkData();
