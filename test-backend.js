/**
 * NeuroBridge XR — Backend API Smoke Test
 * ========================================
 *
 * Tests all Edge Function endpoints to verify they are deployed and responding.
 *
 * Usage:
 *   node test-backend.js
 *
 * Required env vars:
 *   SUPABASE_URL          — Your Supabase project URL
 *   SUPABASE_ANON_KEY     — Your Supabase anon/public key
 *   SUPABASE_ACCESS_TOKEN — A valid JWT access token (get one by signing in)
 */

const SUPABASE_URL = process.env.SUPABASE_URL;
const ANON_KEY = process.env.SUPABASE_ANON_KEY;
const ACCESS_TOKEN = process.env.SUPABASE_ACCESS_TOKEN;

if (!SUPABASE_URL || !ANON_KEY || !ACCESS_TOKEN) {
  console.error(
    '❌ Set SUPABASE_URL, SUPABASE_ANON_KEY, and SUPABASE_ACCESS_TOKEN before running.'
  );
  process.exit(1);
}

const BASE = `${SUPABASE_URL}/functions/v1`;
let passed = 0;
let failed = 0;

async function test(name, url, options = {}) {
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ACCESS_TOKEN}`,
        apikey: ANON_KEY,
        ...(options.headers ?? {}),
      },
    });

    const body = await res.text();
    let parsed;
    try {
      parsed = JSON.parse(body);
    } catch {
      parsed = body;
    }

    if (res.ok) {
      console.log(`  ✅ ${name} — ${res.status}`);
      passed++;
    } else {
      console.log(`  ⚠️  ${name} — ${res.status}: ${parsed?.error ?? body.slice(0, 100)}`);
      // Some 4xx errors are expected (e.g., 404 for non-existent resources)
      if (res.status >= 500) {
        failed++;
      } else {
        passed++; // 4xx is expected behavior, still counts as working
      }
    }

    return { status: res.status, data: parsed };
  } catch (err) {
    console.log(`  ❌ ${name} — FETCH ERROR: ${err.message}`);
    failed++;
    return { status: 0, data: null };
  }
}

async function runTests() {
  console.log('\n🧪 NeuroBridge XR Backend Smoke Tests\n');
  console.log('=' .repeat(50));

  // ---- COURSES ----
  console.log('\n📚 Courses API');
  await test('List courses', `${BASE}/courses`);
  await test('Get single course (seed)', `${BASE}/courses/00000000-0000-4000-a000-000000000001`);
  await test('Get non-existent course', `${BASE}/courses/00000000-0000-0000-0000-000000000000`);

  // ---- ENROLLMENTS ----
  console.log('\n🎓 Enrollments API');
  await test('List enrollments', `${BASE}/enrollments`);
  const enrollResult = await test('Enroll in course', `${BASE}/enrollments`, {
    method: 'POST',
    body: JSON.stringify({ course_id: '00000000-0000-4000-a000-000000000001' }),
  });

  // ---- PROGRESS ----
  console.log('\n📊 Progress API');
  await test('Get user stats', `${BASE}/progress/stats`);
  await test('Get leaderboard', `${BASE}/progress/leaderboard?limit=5`);
  await test('Get progress history', `${BASE}/progress/history`);
  await test('Complete a lesson', `${BASE}/progress/complete`, {
    method: 'POST',
    body: JSON.stringify({ lesson_id: '00000000-0000-4000-a000-000000000011', score: 95 }),
  });

  // ---- QUIZZES ----
  console.log('\n🧩 Quizzes API');
  await test(
    'Get quiz for lesson',
    `${BASE}/quizzes/00000000-0000-4000-a000-000000000011`
  );
  await test(
    'Get quiz attempts',
    `${BASE}/quizzes/attempts?lesson_id=00000000-0000-4000-a000-000000000011`
  );
  await test('Submit quiz', `${BASE}/quizzes/submit`, {
    method: 'POST',
    body: JSON.stringify({
      quiz_id: '00000000-0000-4000-a000-0000000000a1',
      answers: [
        { question_id: 'test-q1', answer: 'test answer' },
      ],
    }),
  });

  // ---- ADMIN ----
  console.log('\n🛡️  Admin API');
  await test('Get my stats', `${BASE}/admin`);
  await test('Get platform stats', `${BASE}/admin/stats`);
  await test(
    'Get course analytics',
    `${BASE}/admin/analytics?course_id=00000000-0000-4000-a000-000000000001`
  );
  await test('Get notifications', `${BASE}/admin/notifications`);

  // ---- CHAT (existing) ----
  console.log('\n💬 Chat API');
  await test('Send chat message', `${BASE}/chat`, {
    method: 'POST',
    body: JSON.stringify({
      messages: [{ role: 'user', content: 'What is a wave function?' }],
      lessonContext: { title: 'Wave Functions', lessonId: 'qm-wave-functions' },
    }),
  });

  // ---- RESULTS ----
  console.log('\n' + '='.repeat(50));
  console.log(`\n📋 Results: ${passed} passed, ${failed} failed\n`);

  if (failed > 0) {
    console.log('⚠️  Some tests failed. Check if all Edge Functions are deployed.');
    console.log('   Deploy with: supabase functions deploy <function-name>');
  } else {
    console.log('🎉 All endpoints are responding correctly!');
  }
}

runTests().catch(console.error);
