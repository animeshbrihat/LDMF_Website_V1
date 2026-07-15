'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody, Button, Input } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface Activity { id: string; title: string; titleHi: string; description: string; date: string | null; createdAt: string }

export default function ActivitiesPage() {
  const [items, setItems] = useState<Activity[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Activity | null>(null)
  const [form, setForm] = useState({ title: '', titleHi: '', description: '', descriptionHi: '', date: '' })
  const [saving, setSaving] = useState(false)

  const load = () => api.get<Activity[]>('/activities').then(setItems).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  function openCreate() { setEditing(null); setForm({ title: '', titleHi: '', description: '', descriptionHi: '', date: '' }); setShowForm(true) }
  function openEdit(a: Activity) { setEditing(a); setForm({ title: a.title, titleHi: a.titleHi, description: a.description, descriptionHi: '', date: a.date ? a.date.slice(0, 10) : '' }); setShowForm(true) }

  async function save() {
    setSaving(true)
    try {
      const data = { ...form, date: form.date ? new Date(form.date).toISOString() : null }
      if (editing) await api.patch(`/activities/${editing.id}`, data)
      else await api.post('/activities', data)
      setShowForm(false); load()
    } finally { setSaving(false) }
  }

  async function remove(id: string) { if (!confirm('Delete?')) return; await api.delete(`/activities/${id}`); load() }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-crimson">Activities & Programs</h1>
        <Button onClick={openCreate}>+ New Activity</Button>
      </div>

      {showForm && (
        <Card className="mb-6"><CardBody className="p-6">
          <h2 className="font-display text-lg font-bold mb-4">{editing ? 'Edit Activity' : 'New Activity'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input label="Title (English)" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
            <Input label="Title (Hindi)" value={form.titleHi} onChange={e => setForm(f => ({ ...f, titleHi: e.target.value }))} />
            <Input label="Description (English)" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            <Input label="Description (Hindi)" value={form.descriptionHi} onChange={e => setForm(f => ({ ...f, descriptionHi: e.target.value }))} />
            <Input label="Date" type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
          </div>
          <div className="flex gap-3">
            <Button onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save'}</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </CardBody></Card>
      )}

      {loading ? <div className="text-ink-300 text-sm">Loading…</div> : (
        <div className="space-y-3">
          {items.map(a => (
            <Card key={a.id}>
              <CardBody className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-medium text-ink">{a.title}</p>
                  <p className="text-sm text-ink-400 mt-0.5 line-clamp-1">{a.description}</p>
                  {a.date && <p className="text-xs text-ink-300 mt-1">📅 {new Date(a.date).toLocaleDateString('en-IN')}</p>}
                </div>
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" variant="outline" onClick={() => openEdit(a)}>Edit</Button>
                  <Button size="sm" variant="ghost" className="text-red-500" onClick={() => remove(a.id)}>Delete</Button>
                </div>
              </CardBody>
            </Card>
          ))}
          {!items.length && <p className="text-ink-300 text-sm text-center py-8">No activities yet.</p>}
        </div>
      )}
    </div>
  )
}
