'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody, Button, Input } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface Highlight { id: string; year: number; title: string; titleHi: string; description: string; descriptionHi: string; sortOrder: number }

export default function HighlightsPage() {
  const [items, setItems] = useState<Highlight[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Highlight | null>(null)
  const [form, setForm] = useState({ year: new Date().getFullYear(), title: '', titleHi: '', description: '', descriptionHi: '', sortOrder: 0 })
  const [saving, setSaving] = useState(false)

  const load = () => api.get<Highlight[]>('/highlights').then(setItems).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  function openCreate() { setEditing(null); setForm({ year: new Date().getFullYear(), title: '', titleHi: '', description: '', descriptionHi: '', sortOrder: items.length + 1 }); setShowForm(true) }
  function openEdit(h: Highlight) { setEditing(h); setForm({ year: h.year, title: h.title, titleHi: h.titleHi, description: h.description, descriptionHi: h.descriptionHi, sortOrder: h.sortOrder }); setShowForm(true) }

  async function save() {
    setSaving(true)
    try {
      if (editing) await api.patch(`/highlights/${editing.id}`, form)
      else await api.post('/highlights', form)
      setShowForm(false); load()
    } finally { setSaving(false) }
  }

  async function remove(id: string) { if (!confirm('Delete?')) return; await api.delete(`/highlights/${id}`); load() }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-crimson">Highlights / Milestones</h1>
        <Button onClick={openCreate}>+ New Milestone</Button>
      </div>

      {showForm && (
        <Card className="mb-6"><CardBody className="p-6">
          <h2 className="font-display text-lg font-bold mb-4">{editing ? 'Edit Milestone' : 'New Milestone'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input label="Year" type="number" value={String(form.year)} onChange={e => setForm(f => ({ ...f, year: Number(e.target.value) }))} />
            <Input label="Sort Order" type="number" value={String(form.sortOrder)} onChange={e => setForm(f => ({ ...f, sortOrder: Number(e.target.value) }))} />
            <Input label="Title (English)" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
            <Input label="Title (Hindi)" value={form.titleHi} onChange={e => setForm(f => ({ ...f, titleHi: e.target.value }))} />
            <Input label="Description (English)" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            <Input label="Description (Hindi)" value={form.descriptionHi} onChange={e => setForm(f => ({ ...f, descriptionHi: e.target.value }))} />
          </div>
          <div className="flex gap-3">
            <Button onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save'}</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </CardBody></Card>
      )}

      {loading ? <div className="text-ink-300 text-sm">Loading…</div> : (
        <div className="relative pl-8">
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-cream-300" />
          {items.map(h => (
            <div key={h.id} className="relative mb-6">
              <div className="absolute -left-5 top-1 w-4 h-4 rounded-full bg-gold border-2 border-white" />
              <Card>
                <CardBody className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-gold-700 font-bold text-lg mr-2">{h.year}</span>
                    <span className="font-medium text-ink">{h.title}</span>
                    <p className="text-xs text-ink-400 mt-1">{h.description}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" variant="outline" onClick={() => openEdit(h)}>Edit</Button>
                    <Button size="sm" variant="ghost" className="text-red-500" onClick={() => remove(h.id)}>Delete</Button>
                  </div>
                </CardBody>
              </Card>
            </div>
          ))}
          {!items.length && <p className="text-ink-300 text-sm text-center py-8">No milestones yet.</p>}
        </div>
      )}
    </div>
  )
}
