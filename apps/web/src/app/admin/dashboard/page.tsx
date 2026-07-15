'use client'

import { useEffect, useState } from 'react'
import { Card, CardBody, CardHeader } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

interface Stats {
  donations: { total: number; count: number }
  volunteersThisMonth: number
  publishedPosts: number
  upcomingEvents: number
  galleryPhotos: number
  unreadContacts: number
}

interface Activity {
  recentDonations: Array<{ id: string; donorName: string; amount: number; createdAt: string }>
  recentVolunteers: Array<{ id: string; name: string; city: string; submittedAt: string }>
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [activity, setActivity] = useState<Activity | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get<Stats>('/home/dashboard'),
      api.get<Activity>('/home/activity'),
    ]).then(([s, a]) => {
      setStats(s)
      setActivity(a)
    }).catch(console.error).finally(() => setLoading(false))
  }, [])

  const statCards = stats ? [
    { label: 'Total Donations', value: `₹${stats.donations.total.toLocaleString('en-IN')}`, sub: `${stats.donations.count} transactions`, color: 'text-crimson' },
    { label: 'Volunteers (This Month)', value: String(stats.volunteersThisMonth), sub: 'New applications', color: 'text-gold-700' },
    { label: 'News Posts', value: String(stats.publishedPosts), sub: 'Published', color: 'text-ink' },
    { label: 'Upcoming Events', value: String(stats.upcomingEvents), sub: 'Scheduled', color: 'text-ink' },
    { label: 'Gallery Photos', value: String(stats.galleryPhotos), sub: 'Uploaded', color: 'text-ink' },
    { label: 'Unread Messages', value: String(stats.unreadContacts), sub: 'Contact submissions', color: stats.unreadContacts > 0 ? 'text-red-500' : 'text-ink' },
  ] : []

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-crimson">Dashboard</h1>
        <p className="text-ink-400 mt-1">Welcome back. Here's your foundation's overview.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          {[...Array(6)].map((_, i) => (
            <Card key={i}><CardBody><div className="h-16 bg-cream-200 animate-pulse rounded-lg" /></CardBody></Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          {statCards.map((s) => (
            <Card key={s.label}>
              <CardBody>
                <p className="text-xs text-ink-400 mb-1">{s.label}</p>
                <p className={`font-display text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-ink-300 mt-1">{s.sub}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ink">Recent Donations</h2>
              <a href="/dashboard/donations" className="text-xs text-crimson hover:underline">View all</a>
            </div>
          </CardHeader>
          <CardBody>
            {!activity?.recentDonations?.length ? (
              <p className="text-ink-300 text-sm text-center py-4">No donations yet</p>
            ) : (
              <div className="divide-y divide-cream-200">
                {activity.recentDonations.map((d) => (
                  <div key={d.id} className="py-2.5 flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium text-ink">{d.donorName}</p>
                      <p className="text-xs text-ink-400">{new Date(d.createdAt).toLocaleDateString('en-IN')}</p>
                    </div>
                    <span className="text-sm font-bold text-crimson">₹{d.amount.toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-ink">Recent Volunteers</h2>
              <a href="/dashboard/volunteers" className="text-xs text-crimson hover:underline">View all</a>
            </div>
          </CardHeader>
          <CardBody>
            {!activity?.recentVolunteers?.length ? (
              <p className="text-ink-300 text-sm text-center py-4">No applications yet</p>
            ) : (
              <div className="divide-y divide-cream-200">
                {activity.recentVolunteers.map((v) => (
                  <div key={v.id} className="py-2.5 flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium text-ink">{v.name}</p>
                      <p className="text-xs text-ink-400">{v.city}</p>
                    </div>
                    <span className="text-xs text-ink-300">{new Date(v.submittedAt).toLocaleDateString('en-IN')}</span>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
