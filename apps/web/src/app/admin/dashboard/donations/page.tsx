'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody, Badge } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface Donation { id: string; donorName: string; email: string; phone: string | null; amount: number; status: string; razorpayPaymentId: string | null; createdAt: string; showOnWall: boolean }

export default function DonationsPage() {
  const [items, setItems] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    api.get<Donation[]>('/donations').then(d => {
      setItems(d)
      setTotal(d.filter(x => x.status === 'success').reduce((acc, x) => acc + x.amount, 0))
    }).finally(() => setLoading(false))
  }, [])

  const exportCSV = () => {
    const headers = ['Donor', 'Email', 'Phone', 'Amount', 'Status', 'Date', 'Wall']
    const rows = items.map(d => [
      `"${d.donorName.replace(/"/g, '""')}"`,
      `"${d.email}"`,
      `"${d.phone || ''}"`,
      d.amount,
      d.status,
      new Date(d.createdAt).toLocaleDateString('en-IN'),
      d.showOnWall ? 'Yes' : 'No'
    ])
    const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', `donations_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-crimson">Donations</h1>
          <p className="text-ink-400 text-sm mt-1">Total collected: <strong>₹{total.toLocaleString('en-IN')}</strong></p>
        </div>
        <button
          onClick={exportCSV}
          disabled={!items.length}
          className="bg-crimson text-cream hover:bg-crimson-800 disabled:opacity-50 text-sm font-bold py-2 px-4 rounded-lg transition-colors flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export to CSV
        </button>
      </div>

      {loading ? <div className="text-ink-300 text-sm">Loading…</div> : (
        <Card>
          <CardBody className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-cream text-ink-600 text-xs uppercase">
                  <tr>
                    {['Donor', 'Email', 'Amount', 'Status', 'Date', 'Wall'].map(h => (
                      <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-200">
                  {items.map(d => (
                    <tr key={d.id} className="hover:bg-cream-50">
                      <td className="px-4 py-3 font-medium">{d.donorName}</td>
                      <td className="px-4 py-3 text-ink-500">{d.email}</td>
                      <td className="px-4 py-3 font-bold text-crimson">₹{d.amount.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3"><Badge variant={d.status === 'success' ? 'crimson' : d.status === 'pending' ? 'gold' : 'ink'}>{d.status}</Badge></td>
                      <td className="px-4 py-3 text-ink-400">{new Date(d.createdAt).toLocaleDateString('en-IN')}</td>
                      <td className="px-4 py-3">{d.showOnWall ? '✓' : '—'}</td>
                    </tr>
                  ))}
                  {!items.length && (
                    <tr><td colSpan={6} className="px-4 py-8 text-center text-ink-300">No donations yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  )
}
