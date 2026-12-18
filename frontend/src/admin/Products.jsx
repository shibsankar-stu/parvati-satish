import { useMemo, useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useCatalog } from '../context/CatalogContext'
import { categories } from '../data/categories'
import { formatCurrency } from '../utils/formatCurrency'
import Modal from '../components/common/Modal'
import { useToast } from '../context/ToastContext'
import Badge from '../components/common/Badge'

const blank = {
  name: '',
  category: 'Gas Chulha',
  categorySlug: 'gas-chulha',
  price: '',
  originalPrice: '',
  stock: '',
  sku: '',
  description: '',
  image: '',
}

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useCatalog()
  const toast = useToast()
  const [q, setQ] = useState('')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(blank)
  const [confirmId, setConfirmId] = useState(null)

  const list = useMemo(
    () =>
      products.filter((p) =>
        [p.name, p.sku, p.category].join(' ').toLowerCase().includes(q.toLowerCase())
      ),
    [products, q]
  )

  const openNew = () => {
    setEditing('new')
    setForm(blank)
  }

  const openEdit = (p) => {
    setEditing(p.id)
    setForm({
      name: p.name,
      category: p.category,
      categorySlug: p.categorySlug,
      price: p.price,
      originalPrice: p.originalPrice,
      stock: p.stock,
      sku: p.sku || '',
      description: p.description || '',
      image: p.images?.[0] || '',
    })
  }

  const save = async () => {
    if (!form.name || !form.price) {
      toast.error('Name and price are required.')
      return
    }
    const cat = categories.find((c) => c.slug === form.categorySlug)
    const payload = {
      ...form,
      category: cat?.name || form.category,
      price: Number(form.price),
      originalPrice: Number(form.originalPrice || form.price),
      stock: Number(form.stock || 0),
      images: form.image ? [form.image] : [],
    }
    try {
    if (editing === 'new') {
      await addProduct(payload)
      toast.success('Product added')
    } else {
      await updateProduct(editing, payload)
      toast.success('Product updated')
    }
    setEditing(null)
    } catch (error) { toast.error(error.message) }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl">Products</h1>
          <p className="text-sm text-muted">{products.length} in catalogue</p>
        </div>
        <button type="button" onClick={openNew} className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream">
          <Plus className="h-4 w-4" /> Add product
        </button>
      </div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search name, SKU, category"
        className="mt-5 w-full max-w-sm rounded-full border border-stone bg-white px-4 py-2.5 text-sm"
      />
      <div className="mt-4 overflow-x-auto rounded-2xl border border-stone bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-sand text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Stock</th>
              <th className="px-4 py-3 font-medium" />
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id} className="border-t border-stone">
                <td className="px-4 py-3">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-xs text-muted">{p.sku}</p>
                </td>
                <td className="px-4 py-3">{p.category}</td>
                <td className="px-4 py-3">
                  {formatCurrency(p.price)}
                  <button
                    type="button"
                    className="ml-2 text-xs text-copper"
                    onClick={() => {
                      const next = window.prompt('New price (INR)', String(p.price))
                      if (next && !Number.isNaN(Number(next))) {
                        updateProduct(p.id, { price: Number(next) })
                        toast.success('Price updated')
                      }
                    }}
                  >
                    edit
                  </button>
                </td>
                <td className="px-4 py-3">
                  {p.stock <= 0 ? <Badge tone="out">Out</Badge> : p.stock}
                  <button
                    type="button"
                    className="ml-2 text-xs text-copper"
                    onClick={() => {
                      const next = window.prompt('New stock', String(p.stock))
                      if (next !== null && !Number.isNaN(Number(next))) {
                        updateProduct(p.id, { stock: Number(next) })
                        toast.success('Stock updated')
                      }
                    }}
                  >
                    edit
                  </button>
                </td>
                <td className="px-4 py-3 text-right">
                  <button type="button" onClick={() => openEdit(p)} className="mr-2 rounded-full p-2 hover:bg-sand" aria-label="Edit">
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => setConfirmId(p.id)} className="rounded-full p-2 hover:bg-sand" aria-label="Delete">
                    <Trash2 className="h-4 w-4 text-rose" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={editing === 'new' ? 'Add product' : 'Edit product'}
        footer={
          <>
            <button type="button" onClick={() => setEditing(null)} className="rounded-full px-4 py-2 text-sm">
              Cancel
            </button>
            <button type="button" onClick={save} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream">
              Save
            </button>
          </>
        }
      >
        <div className="grid max-h-[60vh] gap-3 overflow-y-auto pr-1 text-sm">
          <label>
            Name
            <input className="mt-1 w-full rounded-xl border border-stone px-3 py-2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <label>
            Category
            <select
              className="mt-1 w-full rounded-xl border border-stone px-3 py-2"
              value={form.categorySlug}
              onChange={(e) => {
                const c = categories.find((x) => x.slug === e.target.value)
                setForm({ ...form, categorySlug: e.target.value, category: c?.name || '' })
              }}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-3 gap-2">
            <label>
              Price
              <input type="number" className="mt-1 w-full rounded-xl border border-stone px-3 py-2" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </label>
            <label>
              MRP
              <input type="number" className="mt-1 w-full rounded-xl border border-stone px-3 py-2" value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })} />
            </label>
            <label>
              Stock
              <input type="number" className="mt-1 w-full rounded-xl border border-stone px-3 py-2" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </label>
          </div>
          <label>
            SKU
            <input className="mt-1 w-full rounded-xl border border-stone px-3 py-2" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
          </label>
          <label>
            Image URL
            <input className="mt-1 w-full rounded-xl border border-stone px-3 py-2" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          </label>
          <label>
            Description
            <textarea rows={3} className="mt-1 w-full rounded-xl border border-stone px-3 py-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </label>
        </div>
      </Modal>

      <Modal
        open={Boolean(confirmId)}
        onClose={() => setConfirmId(null)}
        title="Delete product?"
        footer={
          <>
            <button type="button" onClick={() => setConfirmId(null)} className="rounded-full px-4 py-2 text-sm">
              Cancel
            </button>
            <button
              type="button"
              onClick={async () => {
                try { await deleteProduct(confirmId) } catch (error) { toast.error(error.message); return }
                toast.info('Product removed')
                setConfirmId(null)
              }}
              className="rounded-full bg-rose px-4 py-2 text-sm font-semibold text-white"
            >
              Delete
            </button>
          </>
        }
      >
        <p className="text-sm text-muted">This removes it from the demo catalogue stored in this browser.</p>
      </Modal>
    </div>
  )
}
