'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface Volunteer { id: string; name: string; email: string; phone: string; city: string; skills: string; message: string | null; submittedAt: string }

export default function VolunteersPage() {
  const [items, setItems] = useState<Volunteer[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { api.get<Volunteer[]>('/volunteers').then(setItems).finally(() => setLoading(false)) }, [])

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-crimson">Volunteers</h1>
        <p className="text-ink-400 text-sm mt-1">{items.length} applications total</p>
      </div>

      {loading ? <div className="text-ink-300 text-sm">Loading…</div> : (
        <div className="space-y-3">
          {items.map(v => (
            <Card key={v.id}>
              <CardBody>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-ink">{v.name}</p>
                    <p className="text-sm text-ink-500">{v.email} · {v.phone} · {v.city}</p>
                    <p className="text-sm text-ink-400 mt-1"><span className="font-medium">Skills:</span> {v.skills}</p>
                    {v.message && <p className="text-sm text-ink-400 mt-1 italic">"{v.message}"</p>}
                  </div>
                  <span className="text-xs text-ink-300 shrink-0">{new Date(v.submittedAt).toLocaleDateString('en-IN')}</span>
                </div>
              </CardBody>
            </Card>
          ))}
          {!items.length && <p className="text-ink-300 text-sm text-center py-8">No volunteer applications yet.</p>}
        </div>
      )}
    </div>
  )
}
