const { Client } = require('pg');

const connectionString = 'postgresql://postgres:Mkilani3112000!@db.qedkrrsjuwmhbvqdlrgb.supabase.co:5432/postgres';

async function run() {
  const client = new Client({ connectionString });
  try {
    await client.connect();
    const res = await client.query('SELECT * FROM public.app_users');
    console.log('app_users:', res.rows);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await client.end();
  }
}

run();
