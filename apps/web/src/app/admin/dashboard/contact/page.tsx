'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody, Button, Badge } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface Contact { id: string; name: string; email: string; phone: string | null; subject: string; message: string; isRead: boolean; submittedAt: string }

export default function ContactPage() {
  const [items, setItems] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => api.get<Contact[]>('/contact').then(setItems).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  async function markRead(id: string) { await api.patch(`/contact/${id}/read`, {}); load() }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-crimson">Contact Submissions</h1>
        <p className="text-ink-400 text-sm mt-1">{items.filter(i => !i.isRead).length} unread</p>
      </div>

      {loading ? <div className="text-ink-300 text-sm">Loading…</div> : (
        <div className="space-y-3">
          {items.map(c => (
            <Card key={c.id} className={!c.isRead ? 'border-gold border-2' : ''}>
              <CardBody>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant={c.isRead ? 'cream' : 'gold'}>{c.isRead ? 'Read' : 'New'}</Badge>
                      <span className="text-xs text-ink-400">{new Date(c.submittedAt).toLocaleDateString('en-IN')}</span>
                    </div>
                    <p className="font-medium text-ink">{c.subject}</p>
                    <p className="text-sm text-ink-500">{c.name} · {c.email}{c.phone ? ` · ${c.phone}` : ''}</p>
                    <p className="text-sm text-ink-600 mt-2 leading-relaxed">{c.message}</p>
                  </div>
                  {!c.isRead && (
                    <Button size="sm" variant="outline" onClick={() => markRead(c.id)}>Mark Read</Button>
                  )}
                </div>
              </CardBody>
            </Card>
          ))}
          {!items.length && <p className="text-ink-300 text-sm text-center py-8">No messages yet.</p>}
        </div>
      )}
    </div>
  )
}
