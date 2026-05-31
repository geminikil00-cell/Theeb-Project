const anonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFlZGtycnNqdXdtaGJ2cWRscmdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM0NzAzMzUsImV4cCI6MjA4OTA0NjMzNX0.GJfVkXYTMy7qxKd9CsgJRm1vpOPpFXu1zgTzQ0uuo7E';
const url = 'https://qedkrrsjuwmhbvqdlrgb.supabase.co/rest/v1/app_users?select=*';

async function testFetch() {
    const res = await fetch(url, {
        headers: {
            'apikey': anonKey,
            'Authorization': `Bearer ${anonKey}`,
            'Content-Type': 'application/json'
        }
    });
    console.log(res.status);
    console.log(await res.text());
}
testFetch();
