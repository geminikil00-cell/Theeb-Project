const { Client } = require('pg');

const connectionString = 'postgresql://postgres:Mkilani3112000@db.qedkrrsjuwmhbvqdlrgb.supabase.co:5432/postgres';

async function run() {
  const client = new Client({ connectionString });
  try {
    await client.connect();
    
    // Update moatasem@gym.com's tenant_id to a brand-new unique tenant ID
    const newTenantId = 'gym_moatasem';
    await client.query(
      'UPDATE public.app_users SET tenant_id = $1 WHERE email = $2',
      [newTenantId, 'moatasem@gym.com']
    );
    console.log(`✅ Successfully assigned moatasem@gym.com to brand-new tenant: '${newTenantId}'!`);
  } catch (err) {
    console.error('❌ Error updating tenant:', err);
  } finally {
    await client.end();
  }
}

run();
