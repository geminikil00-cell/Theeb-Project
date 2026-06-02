const { Client } = require('pg');

const connectionString = 'postgresql://postgres:Mkilani3112000!@db.qedkrrsjuwmhbvqdlrgb.supabase.co:5432/postgres';

async function run() {
  const client = new Client({ connectionString });
  try {
    await client.connect();
    
    // Check if the user already exists
    const checkRes = await client.query('SELECT * FROM public.app_users WHERE email = $1', ['moatasem@gym.com']);
    if (checkRes.rows.length > 0) {
      console.log('User moatasem@gym.com already exists. Updating to superuser...');
      await client.query(
        'UPDATE public.app_users SET role = $1, tenant_id = $2 WHERE email = $3',
        ['superuser', 'default_gym', 'moatasem@gym.com']
      );
      console.log('✅ User role updated to superuser successfully.');
      return;
    }

    // Insert new superuser
    const query = `
      INSERT INTO public.app_users (name, email, password, role, status, tenant_id)
      VALUES ($1, $2, $3, $4, $5, $6)
    `;
    const values = ['Moatasem', 'moatasem@gym.com', 'MoatasemGym2026!', 'superuser', 'active', 'default_gym'];
    await client.query(query, values);
    console.log('✅ Created new superuser account moatasem@gym.com successfully!');
  } catch (err) {
    console.error('❌ Error creating user:', err);
  } finally {
    await client.end();
  }
}

run();
