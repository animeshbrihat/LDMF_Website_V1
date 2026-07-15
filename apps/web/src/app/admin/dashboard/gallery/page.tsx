'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody, Button, Input } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface Album { id: string; name: string; nameHi: string; coverImage: string | null; photos: Array<{ id: string }> }

export default function GalleryPage() {
  const [albums, setAlbums] = useState<Album[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', nameHi: '' })
  const [saving, setSaving] = useState(false)

  const load = () => api.get<Album[]>('/gallery/albums').then(setAlbums).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  async function createAlbum() {
    setSaving(true)
    try { await api.post('/gallery/albums', form); setShowForm(false); load() }
    finally { setSaving(false) }
  }

  async function deleteAlbum(id: string) { if (!confirm('Delete album and all photos?')) return; await api.delete(`/gallery/albums/${id}`); load() }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-crimson">Photo Gallery</h1>
        <Button onClick={() => setShowForm(!showForm)}>+ New Album</Button>
      </div>

      {showForm && (
        <Card className="mb-6"><CardBody className="p-6">
          <h2 className="font-display text-lg font-bold mb-4">New Album</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input label="Album Name (English)" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            <Input label="Album Name (Hindi)" value={form.nameHi} onChange={e => setForm(f => ({ ...f, nameHi: e.target.value }))} />
          </div>
          <div className="flex gap-3">
            <Button onClick={createAlbum} disabled={saving}>{saving ? 'Creating…' : 'Create Album'}</Button>
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </CardBody></Card>
      )}

      {loading ? <div className="text-ink-300 text-sm">Loading…</div> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {albums.map(a => (
            <Card key={a.id} hover>
              <div className="aspect-video bg-cream-200 flex items-center justify-center overflow-hidden">
                {a.coverImage
                  ? <img src={a.coverImage} alt={a.name} className="w-full h-full object-cover" />
                  : <span className="text-4xl">🖼️</span>
                }
              </div>
              <CardBody>
                <p className="font-medium text-ink">{a.name}</p>
                <p className="text-xs text-ink-400">{a.photos?.length ?? 0} photos</p>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="outline" asChild>
                    <a href={`/dashboard/gallery/${a.id}`}>Open</a>
                  </Button>
                  <Button size="sm" variant="ghost" className="text-red-500" onClick={() => deleteAlbum(a.id)}>Delete</Button>
                </div>
              </CardBody>
            </Card>
          ))}
          {!albums.length && <p className="text-ink-300 text-sm text-center py-8 col-span-3">No albums yet.</p>}
        </div>
      )}
    </div>
  )
}
