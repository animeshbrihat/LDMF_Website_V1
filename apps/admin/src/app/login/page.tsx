'use client'

import { useState } from 'react'
import { Button, Input, Card, CardBody } from '@ldmf/ui'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!res.ok) {
        setError('Invalid credentials. Please try again.')
        return
      }

      const { access_token } = await res.json()
      document.cookie = `admin_token=${access_token}; path=/; SameSite=Lax`
      window.location.href = '/dashboard'
    } catch {
      setError('Connection failed. Is the API running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-cream px-4">
      <div className="w-full max-w-md">
        {/* Logo / brand */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-crimson flex items-center justify-center mx-auto mb-4">
            <span className="text-cream font-display font-bold text-2xl">L</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-crimson">LDMF Admin Panel</h1>
          <p className="text-ink-400 text-sm mt-1">Lagni Devi Memorial Foundation</p>
        </div>

        <Card>
          <CardBody className="p-8">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@ldmf.org"
                required
              />
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
              {error && (
                <p className="text-red-500 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-2">
                  {error}
                </p>
              )}
              <Button type="submit" disabled={loading} className="w-full mt-2">
                {loading ? 'Signing in…' : 'Sign In'}
              </Button>
            </form>
          </CardBody>
        </Card>

        <p className="text-center text-xs text-ink-300 mt-6">
          Restricted access — authorised personnel only.
        </p>
      </div>
    </div>
  )
}
