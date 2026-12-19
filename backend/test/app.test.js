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

test('product image upload requires an admin session', async () => {
  const r = await fetch(url() + '/api/product-images', { method: 'POST', headers: { 'content-type': 'image/png' }, body: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]) })
  assert.equal(r.status, 401)
})

test('unknown product image IDs return 404', async () => {
  const r = await fetch(url() + '/api/product-images/not-an-id')
  assert.equal(r.status, 404)
})

test('admin can upload and retrieve a product image, and new SKUs are generated', async () => {
  const { default: jwt } = await import('jsonwebtoken')
  const { User, Product, ProductImage } = await import('../src/models.js')
  const previousSecret = process.env.JWT_SECRET
  const originals = [User.findById, ProductImage.create, ProductImage.findById, Product.findOne, Product.create]
  const id = '507f1f77bcf86cd799439011'
  const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
  try {
    process.env.JWT_SECRET = 'test-secret-with-at-least-32-characters'
    const token = jwt.sign({ sub: id }, process.env.JWT_SECRET)
    const headers = { cookie: `session=${token}` }
    User.findById = async () => ({ role: 'admin' })
    ProductImage.create = async (data) => { assert.deepEqual(data.data, png); return { id } }
    ProductImage.findById = () => ({ lean: async () => ({ data: png, contentType: 'image/png' }) })
    const uploaded = await fetch(url() + '/api/product-images', { method: 'POST', headers: { ...headers, 'content-type': 'image/png' }, body: png })
    assert.equal(uploaded.status, 201)
    const { url: imageUrl } = await uploaded.json()
    const image = await fetch(url() + imageUrl)
    assert.equal(image.headers.get('content-type'), 'image/png')
    assert.deepEqual(Buffer.from(await image.arrayBuffer()), png)
    const invalid = await fetch(url() + '/api/product-images', { method: 'POST', headers: { ...headers, 'content-type': 'image/png' }, body: 'not an image' })
    assert.equal(invalid.status, 400)
    Product.findOne = () => ({ sort: () => ({ lean: async () => ({ id: 42 }) }) })
    Product.create = async (data) => data
    const product = await fetch(url() + '/api/products', { method: 'POST', headers: { ...headers, 'content-type': 'application/json' }, body: JSON.stringify({ name: 'Test', price: 100 }) })
    assert.equal(product.status, 201)
    const result = await product.json()
    assert.equal(result.id, 43)
    assert.match(result.sku, /^PE-[0-9A-F-]{36}$/)
  } finally {
    ;[User.findById, ProductImage.create, ProductImage.findById, Product.findOne, Product.create] = originals
    if (previousSecret === undefined) delete process.env.JWT_SECRET
    else process.env.JWT_SECRET = previousSecret
  }
})
