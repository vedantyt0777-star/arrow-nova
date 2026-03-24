const url = process.env.SUPABASE_FUNCTION_URL;
const accessToken = process.env.SUPABASE_ACCESS_TOKEN;

async function test() {
  try {
    if (!url || !accessToken) {
      throw new Error(
        'Set SUPABASE_FUNCTION_URL and SUPABASE_ACCESS_TOKEN before running this script.'
      );
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ messages: [{ role: 'user', content: 'Hi' }] }),
    });

    console.log('Status:', res.status);
    console.log('Headers:', Object.fromEntries(res.headers.entries()));
    const text = await res.text();
    console.log('Body:', text);
  } catch (err) {
    console.error('Fetch Error:', err.message);
  }
}

test();
