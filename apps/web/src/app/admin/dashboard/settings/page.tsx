'use client'

import { useState } from 'react'
import { Card, CardBody, Button, Input } from '@ldmf/ui'
import { api } from '@/lib/adminApi'

export default function SettingsPage() {
  const [pwd, setPwd] = useState({ newPassword: '', confirm: '' })
  const [pwdSaving, setPwdSaving] = useState(false)
  const [pwdMsg, setPwdMsg] = useState('')

  async function changePassword() {
    if (pwd.newPassword !== pwd.confirm) { setPwdMsg('Passwords do not match'); return }
    if (pwd.newPassword.length < 8) { setPwdMsg('Password must be at least 8 characters'); return }
    setPwdSaving(true)
    try {
      await api.post('/auth/change-password', { newPassword: pwd.newPassword })
      setPwdMsg('Password changed successfully!')
      setPwd({ newPassword: '', confirm: '' })
    } catch (e: any) {
      setPwdMsg(e.message ?? 'Error changing password')
    } finally { setPwdSaving(false) }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-crimson">Settings</h1>
      </div>

      <div className="space-y-6 max-w-xl">
        <Card>
          <CardBody className="p-6">
            <h2 className="font-display text-lg font-bold mb-4">Change Admin Password</h2>
            <div className="flex flex-col gap-4">
              <Input label="New Password" type="password" value={pwd.newPassword} onChange={e => setPwd(p => ({ ...p, newPassword: e.target.value }))} />
              <Input label="Confirm Password" type="password" value={pwd.confirm} onChange={e => setPwd(p => ({ ...p, confirm: e.target.value }))} />
              {pwdMsg && <p className={`text-sm ${pwdMsg.includes('success') ? 'text-green-600' : 'text-red-500'}`}>{pwdMsg}</p>}
              <Button onClick={changePassword} disabled={pwdSaving}>{pwdSaving ? 'Saving…' : 'Change Password'}</Button>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="p-6">
            <h2 className="font-display text-lg font-bold mb-2">API Status</h2>
            <p className="text-sm text-ink-500">API URL: <code className="bg-cream px-2 py-0.5 rounded text-xs">{process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1'}</code></p>
            <p className="text-sm text-ink-400 mt-2">Swagger Docs: <a href="http://localhost:4000/api/docs" target="_blank" rel="noopener" className="text-crimson hover:underline">http://localhost:4000/api/docs</a></p>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
