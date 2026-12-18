process.env.JWT_SECRET = 'ittcab-smoke-test-secret-that-is-long-enough-123456';
const jwt = require('jsonwebtoken');
const { app } = require('../server');

const run = async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const customerToken = jwt.sign({ id: 'smoke-customer', role: 'customer' }, process.env.JWT_SECRET, { issuer: 'ittcab-api', audience: 'ittcab-admin' });
  const checks = [
    { method: 'GET', path: '/api/bookings', expected: 401, label: 'booking list requires login' },
    { method: 'GET', path: '/api/cab-bookings', expected: 401, label: 'cab list requires login' },
    { method: 'POST', path: '/api/tours', body: {}, expected: 401, label: 'tour mutations require login' },
    { method: 'PUT', path: '/api/bookings/invalid/status', body: { status: 'Confirmed' }, expected: 401, label: 'booking status changes require login' },
    { method: 'GET', path: '/api/auth/me', expected: 401, label: 'admin profile requires login' },
    { method: 'GET', path: '/api/bookings', token: customerToken, expected: 403, label: 'customer role cannot read admin leads' },
    { method: 'POST', path: '/api/bookings', body: {}, expected: 400, label: 'invalid public tour booking rejected' },
    { method: 'POST', path: '/api/cab-bookings', body: {}, expected: 400, label: 'invalid public cab booking rejected' },
    { method: 'GET', path: '/', origin: 'https://not-allowed.example', expected: 403, label: 'unapproved browser origin rejected' },
    { method: 'GET', path: '/', origin: 'http://localhost:5173', expected: 200, label: 'local development origin accepted' }
  ];
  try {
    for (const check of checks) {
      const headers = {};
      if (check.body !== undefined) headers['content-type'] = 'application/json';
      if (check.token) headers.authorization = `Bearer ${check.token}`;
      if (check.origin) headers.origin = check.origin;
      const response = await fetch(`${base}${check.path}`, { method: check.method, headers, body: check.body === undefined ? undefined : JSON.stringify(check.body) });
      if (response.status !== check.expected) throw new Error(`${check.label}: expected ${check.expected}, received ${response.status}`);
      console.log(`PASS ${check.label} (${response.status})`);
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
};

run().catch((error) => { console.error('Smoke test failed:', error.message); process.exit(1); });
