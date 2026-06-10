import fs from 'fs';

// Read env file
const envFile = fs.readFileSync('.env.local', 'utf-8');
const env: Record<string, string> = {};
envFile.split('\n').forEach(line => {
  if (line.trim() && !line.startsWith('#')) {
    const [key, ...value] = line.split('=');
    env[key.trim()] = value.join('=').trim();
  }
});

const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.log('Missing env variables');
  process.exit(1);
}

async function testRpc() {
  console.log(`Pinging RPC endpoint: ${supabaseUrl}/rest/v1/rpc/join_mission_waitlist`);
  
  const res = await fetch(`${supabaseUrl}/rest/v1/rpc/join_mission_waitlist`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`
    },
    body: JSON.stringify({ p_email: 'test@example.com', p_project_id: 'test' })
  });

  console.log('Status:', res.status, res.statusText);
  const text = await res.text();
  console.log('Response body:', text);
}

testRpc();
