import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import app from '../src/app.js'
const server = app.listen(0)
after(() => server.close())
const url = () => `http://127.0.0.1:${server.address().port}`
test('health endpoint responds', async () => { const r=await fetch(url()+'/api/health');assert.equal(r.status,200);assert.deepEqual(await r.json(),{ok:true}) })
test('admin routes require a session', async () => {const r=await fetch(url()+'/api/products',{method:'POST',headers:{'content-type':'application/json'},body:'{}'});assert.equal(r.status,401)})
test('cross-origin writes are rejected', async () => {const r=await fetch(url()+'/api/auth/logout',{method:'POST',headers:{origin:'https://other.example'}});assert.equal(r.status,403)})

test('Vercel frontend writes pass the origin check when the proxy changes Host', async () => {
  for (const [path, body] of [['/api/auth/register', '{}'], ['/api/orders', '{}']]) {
    const r = await fetch(url() + path, { method: 'POST', headers: { origin: 'https://parvati-satish.vercel.app', 'content-type': 'application/json' }, body })
    assert.equal(r.status, 400)
    assert.notEqual((await r.json()).error, 'Invalid origin')
  }
})

test('same-host browser writes remain allowed', async () => {
  const r = await fetch(url() + '/api/auth/logout', { method: 'POST', headers: { origin: url() } })
  assert.equal(r.status, 200)
})

test('malformed, lookalike and forged forwarded origins are rejected', async () => {
  for (const origin of ['null', 'not-a-url', 'https://parvati-satish.vercel.app.evil.example', 'https://parvati-satish.vercel.app/path']) {
    const r = await fetch(url() + '/api/auth/logout', { method: 'POST', headers: { origin, 'x-forwarded-host': origin.replace('https://', '') } })
    assert.equal(r.status, 403, origin)
  }
})
