'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody, Button, Input } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface HomeContent {
  heroHeading: string; heroHeadingHi: string
  heroSubheading: string; heroSubheadingHi: string
  missionText: string; missionTextHi: string
  keyNumbers: Array<{ label: string; labelHi: string; value: string }>
}

export default function HomeEditorPage() {
  const [content, setContent] = useState<HomeContent | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => { api.get<HomeContent>('/home').then(setContent).finally(() => setLoading(false)) }, [])

  function updateField(key: keyof HomeContent, value: string) {
    setContent(c => c ? { ...c, [key]: value } : c)
  }

  function updateKeyNumber(i: number, key: string, value: string) {
    setContent(c => {
      if (!c) return c
      const nums = [...c.keyNumbers]
      nums[i] = { ...nums[i], [key]: value }
      return { ...c, keyNumbers: nums }
    })
  }

  async function save() {
    if (!content) return
    setSaving(true)
    try {
      await api.patch('/home', content)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } finally { setSaving(false) }
  }

  if (loading || !content) return <div className="text-ink-300 text-sm">Loading…</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-crimson">Home Page Editor</h1>
        <Button onClick={save} disabled={saving}>{saving ? 'Saving…' : saved ? '✓ Saved!' : 'Save Changes'}</Button>
      </div>

      <div className="space-y-6">
        <Card>
          <CardBody className="p-6">
            <h2 className="font-display text-lg font-bold mb-4">Hero Section</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Heading (English)" value={content.heroHeading} onChange={e => updateField('heroHeading', e.target.value)} />
              <Input label="Heading (Hindi)" value={content.heroHeadingHi} onChange={e => updateField('heroHeadingHi', e.target.value)} />
              <Input label="Subheading (English)" value={content.heroSubheading} onChange={e => updateField('heroSubheading', e.target.value)} />
              <Input label="Subheading (Hindi)" value={content.heroSubheadingHi} onChange={e => updateField('heroSubheadingHi', e.target.value)} />
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="p-6">
            <h2 className="font-display text-lg font-bold mb-4">Mission Text</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-ink-700">Mission (English)</label>
                <textarea className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm min-h-[80px] focus:outline-none focus:ring-2 focus:ring-crimson" value={content.missionText} onChange={e => updateField('missionText', e.target.value)} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-ink-700">Mission (Hindi)</label>
                <textarea className="w-full px-4 py-2.5 rounded-lg border border-cream-300 text-sm min-h-[80px] focus:outline-none focus:ring-2 focus:ring-crimson font-devanagari" value={content.missionTextHi} onChange={e => updateField('missionTextHi', e.target.value)} />
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="p-6">
            <h2 className="font-display text-lg font-bold mb-4">Key Numbers</h2>
            <div className="space-y-4">
              {content.keyNumbers.map((num, i) => (
                <div key={i} className="grid grid-cols-3 gap-3">
                  <Input label={`Value ${i + 1}`} value={num.value} onChange={e => updateKeyNumber(i, 'value', e.target.value)} hint="e.g. 500+" />
                  <Input label="Label (English)" value={num.label} onChange={e => updateKeyNumber(i, 'label', e.target.value)} />
                  <Input label="Label (Hindi)" value={num.labelHi} onChange={e => updateKeyNumber(i, 'labelHi', e.target.value)} />
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
