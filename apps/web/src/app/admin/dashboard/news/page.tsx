'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody, Button, Input, Badge } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface NewsPost {
  id: string; title: string; titleHi: string; slug: string
  isPublished: boolean; publishedAt: string | null; createdAt: string
}

export default function NewsPage() {
  const [posts, setPosts] = useState<NewsPost[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<NewsPost | null>(null)
  const [form, setForm] = useState({ title: '', titleHi: '', slug: '', body: '', bodyHi: '', isPublished: false })
  const [saving, setSaving] = useState(false)

  const load = () => api.get<NewsPost[]>('/news?all=true').then(setPosts).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  function openCreate() { setEditing(null); setForm({ title: '', titleHi: '', slug: '', body: '', bodyHi: '', isPublished: false }); setShowForm(true) }
  function openEdit(p: NewsPost) { setEditing(p); setForm({ title: p.title, titleHi: p.titleHi, slug: p.slug, body: '', bodyHi: '', isPublished: p.isPublished }); setShowForm(true) }

  async function save() {
    setSaving(true)
    try {
      if (editing) await api.patch(`/news/${editing.id}`, form)
      else await api.post('/news', form)
      setShowForm(false); load()
    } finally { setSaving(false) }
  }

  async function togglePublish(p: NewsPost) {
    await api.patch(`/news/${p.id}`, { isPublished: !p.isPublished, publishedAt: !p.isPublished ? new Date().toISOString() : null })
    load()
  }

  async function remove(id: string) {
    if (!confirm('Delete this post?')) return
    await api.delete(`/news/${id}`); load()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-crimson">News / Updates</h1>
          <p className="text-ink-400 text-sm mt-1">{posts.length} posts total</p>
        </div>
        <Button onClick={openCreate}>+ New Post</Button>
      </div>

      {showForm && (
        <Card className="mb-6">
          <CardBody className="p-6">
            <h2 className="font-display text-lg font-bold mb-4">{editing ? 'Edit Post' : 'New Post'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Input label="Title (English)" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
              <Input label="Title (Hindi)" value={form.titleHi} onChange={e => setForm(f => ({ ...f, titleHi: e.target.value }))} />
              <Input label="Slug (URL)" value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} hint="e.g. my-post-title" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-ink-700">Body (English)</label>
                <textarea className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm min-h-[120px] focus:outline-none focus:ring-2 focus:ring-crimson" value={form.body} onChange={e => setForm(f => ({ ...f, body: e.target.value }))} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-ink-700">Body (Hindi)</label>
                <textarea className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm min-h-[120px] focus:outline-none focus:ring-2 focus:ring-crimson font-devanagari" value={form.bodyHi} onChange={e => setForm(f => ({ ...f, bodyHi: e.target.value }))} />
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm mb-4 cursor-pointer">
              <input type="checkbox" checked={form.isPublished} onChange={e => setForm(f => ({ ...f, isPublished: e.target.checked }))} className="w-4 h-4 accent-crimson" />
              Publish immediately
            </label>
            <div className="flex gap-3">
              <Button onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save'}</Button>
              <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </CardBody>
        </Card>
      )}

      {loading ? <div className="text-ink-300 text-sm">Loading…</div> : (
        <div className="space-y-3">
          {posts.map(p => (
            <Card key={p.id}>
              <CardBody className="flex items-center justify-between gap-4 py-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={p.isPublished ? 'crimson' : 'cream'}>{p.isPublished ? 'Published' : 'Draft'}</Badge>
                    <span className="text-xs text-ink-400">{new Date(p.createdAt).toLocaleDateString('en-IN')}</span>
                  </div>
                  <p className="font-medium text-ink truncate">{p.title}</p>
                  <p className="text-xs text-ink-400 truncate">/{p.slug}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button size="sm" variant="ghost" onClick={() => togglePublish(p)}>{p.isPublished ? 'Unpublish' : 'Publish'}</Button>
                  <Button size="sm" variant="outline" onClick={() => openEdit(p)}>Edit</Button>
                  <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50" onClick={() => remove(p.id)}>Delete</Button>
                </div>
              </CardBody>
            </Card>
          ))}
          {!posts.length && <p className="text-ink-300 text-sm text-center py-8">No posts yet. Create your first one.</p>}
        </div>
      )}
    </div>
  )
}
