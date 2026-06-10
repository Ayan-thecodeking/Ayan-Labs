import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

async function test() {
  const { data: feedback, error: fError } = await supabase.from('feedback_items').select('*').limit(1);
  console.log('Feedback:', feedback, fError);

  const { data: logs, error: lError } = await supabase.from('build_logs').select('*').limit(1);
  console.log('Logs:', logs, lError);
}

test();
