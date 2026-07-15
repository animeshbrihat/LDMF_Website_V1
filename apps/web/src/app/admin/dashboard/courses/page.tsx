'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody, Button, Input, Badge } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface Course { id: string; title: string; titleHi: string; googleFormUrl: string; isActive: boolean; createdAt: string }

export default function CoursesPage() {
  const [items, setItems] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Course | null>(null)
  const [form, setForm] = useState({ title: '', titleHi: '', description: '', descriptionHi: '', googleFormUrl: '', isActive: true })
  const [saving, setSaving] = useState(false)

  const load = () => api.get<Course[]>('/courses?all=true').then(setItems).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  function openCreate() { setEditing(null); setForm({ title: '', titleHi: '', description: '', descriptionHi: '', googleFormUrl: '', isActive: true }); setShowForm(true) }
  function openEdit(c: Course) { setEditing(c); setForm({ title: c.title, titleHi: c.titleHi, description: '', descriptionHi: '', googleFormUrl: c.googleFormUrl, isActive: c.isActive }); setShowForm(true) }

  async function save() {
    setSaving(true)
    try {
      if (editing) await api.patch(`/courses/${editing.id}`, form)
      else await api.post('/courses', form)
      setShowForm(false); load()
    } finally { setSaving(false) }
  }

  async function toggle(c: Course) { await api.patch(`/courses/${c.id}`, { isActive: !c.isActive }); load() }
  async function remove(id: string) { if (!confirm('Delete?')) return; await api.delete(`/courses/${id}`); load() }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-crimson">Free Courses</h1>
        <Button onClick={openCreate}>+ New Course</Button>
      </div>

      {showForm && (
        <Card className="mb-6"><CardBody className="p-6">
          <h2 className="font-display text-lg font-bold mb-4">{editing ? 'Edit Course' : 'New Course'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input label="Title (English)" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
            <Input label="Title (Hindi)" value={form.titleHi} onChange={e => setForm(f => ({ ...f, titleHi: e.target.value }))} />
            <Input label="Description (English)" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            <Input label="Description (Hindi)" value={form.descriptionHi} onChange={e => setForm(f => ({ ...f, descriptionHi: e.target.value }))} />
            <Input label="Google Form URL" value={form.googleFormUrl} onChange={e => setForm(f => ({ ...f, googleFormUrl: e.target.value }))} hint="https://forms.google.com/..." className="md:col-span-2" />
          </div>
          <label className="flex items-center gap-2 text-sm mb-4 cursor-pointer">
            <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} className="w-4 h-4 accent-crimson" />
            Active (visible on website)
          </label>
          <div className="flex gap-3">
            <Button onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save'}</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </CardBody></Card>
      )}

      {loading ? <div className="text-ink-300 text-sm">Loading…</div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map(c => (
            <Card key={c.id}>
              <CardBody>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <Badge variant={c.isActive ? 'crimson' : 'cream'}>{c.isActive ? 'Active' : 'Inactive'}</Badge>
                  <span className="text-xs text-ink-400">{new Date(c.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
                <p className="font-medium text-ink mb-1">{c.title}</p>
                <p className="text-xs text-ink-400 mb-3 truncate">{c.googleFormUrl}</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" onClick={() => toggle(c)}>{c.isActive ? 'Deactivate' : 'Activate'}</Button>
                  <Button size="sm" variant="outline" onClick={() => openEdit(c)}>Edit</Button>
                  <Button size="sm" variant="ghost" className="text-red-500" onClick={() => remove(c.id)}>Delete</Button>
                </div>
              </CardBody>
            </Card>
          ))}
          {!items.length && <p className="text-ink-300 text-sm text-center py-8 col-span-2">No courses yet.</p>}
        </div>
      )}
    </div>
  )
}
