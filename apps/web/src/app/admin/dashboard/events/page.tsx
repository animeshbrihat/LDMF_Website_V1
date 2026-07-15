'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody, Button, Input, Badge } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface Event { id: string; title: string; titleHi: string; date: string; location: string; isUpcoming: boolean }

export default function EventsPage() {
  const [items, setItems] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Event | null>(null)
  const [form, setForm] = useState({ title: '', titleHi: '', description: '', descriptionHi: '', date: '', location: '', isUpcoming: true })
  const [saving, setSaving] = useState(false)

  const load = () => api.get<Event[]>('/events').then(setItems).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  function openCreate() { setEditing(null); setForm({ title: '', titleHi: '', description: '', descriptionHi: '', date: '', location: '', isUpcoming: true }); setShowForm(true) }
  function openEdit(e: Event) { setEditing(e); setForm({ title: e.title, titleHi: e.titleHi, description: '', descriptionHi: '', date: e.date.slice(0, 10), location: e.location, isUpcoming: e.isUpcoming }); setShowForm(true) }

  async function save() {
    setSaving(true)
    try {
      const data = { ...form, date: new Date(form.date).toISOString() }
      if (editing) await api.patch(`/events/${editing.id}`, data)
      else await api.post('/events', data)
      setShowForm(false); load()
    } finally { setSaving(false) }
  }

  async function remove(id: string) { if (!confirm('Delete?')) return; await api.delete(`/events/${id}`); load() }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-crimson">Events</h1>
        <Button onClick={openCreate}>+ New Event</Button>
      </div>

      {showForm && (
        <Card className="mb-6"><CardBody className="p-6">
          <h2 className="font-display text-lg font-bold mb-4">{editing ? 'Edit Event' : 'New Event'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input label="Title (English)" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
            <Input label="Title (Hindi)" value={form.titleHi} onChange={e => setForm(f => ({ ...f, titleHi: e.target.value }))} />
            <Input label="Description (English)" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            <Input label="Description (Hindi)" value={form.descriptionHi} onChange={e => setForm(f => ({ ...f, descriptionHi: e.target.value }))} />
            <Input label="Date" type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
            <Input label="Location" value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} />
          </div>
          <label className="flex items-center gap-2 text-sm mb-4 cursor-pointer">
            <input type="checkbox" checked={form.isUpcoming} onChange={e => setForm(f => ({ ...f, isUpcoming: e.target.checked }))} className="w-4 h-4 accent-crimson" />
            Mark as upcoming
          </label>
          <div className="flex gap-3">
            <Button onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save'}</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </CardBody></Card>
      )}

      {loading ? <div className="text-ink-300 text-sm">Loading…</div> : (
        <div className="space-y-3">
          {items.map(ev => (
            <Card key={ev.id}>
              <CardBody className="flex items-center justify-between gap-4 py-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={ev.isUpcoming ? 'crimson' : 'cream'}>{ev.isUpcoming ? 'Upcoming' : 'Past'}</Badge>
                    <span className="text-xs text-ink-400">{new Date(ev.date).toLocaleDateString('en-IN')}</span>
                  </div>
                  <p className="font-medium text-ink">{ev.title}</p>
                  <p className="text-xs text-ink-400">📍 {ev.location}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => openEdit(ev)}>Edit</Button>
                  <Button size="sm" variant="ghost" className="text-red-500" onClick={() => remove(ev.id)}>Delete</Button>
                </div>
              </CardBody>
            </Card>
          ))}
          {!items.length && <p className="text-ink-300 text-sm text-center py-8">No events yet.</p>}
        </div>
      )}
    </div>
  )
}
