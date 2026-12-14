import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AuthCard } from '@/components/AuthCard'
import { FormField } from '@/components/FormField'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'
import { getErrorMessage } from '@/lib/errors'
import { validateEmail } from '@/lib/validation'

export default function Login() {
  const { login, resendVerification } = useAuth()
  const location = useLocation()
  const [form, setForm] = useState({ email: location.state?.email ?? '', password: '' })
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState(
    location.state?.registered
      ? { type: 'success', text: 'Account created. Open the verification link sent to your email, then sign in.' }
      : null,
  )
  const [unverified, setUnverified] = useState(false)
  const [busy, setBusy] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setUnverified(false)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = {
      email: validateEmail(form.email),
      password: form.password ? '' : 'Password is required.',
    }
    setErrors(found)
    if (found.email || found.password) return

    setBusy(true)
    setMessage(null)
    try {
      // On success GuestRoute redirects to the workspace.
      if ((await login(form.email, form.password)) === 'unverified') {
        setUnverified(true)
        setMessage({
          type: 'destructive',
          text: 'Your email is not verified yet. Check your inbox and spam folder.',
        })
      }
    } catch (error) {
      setMessage({ type: 'destructive', text: getErrorMessage(error) })
    } finally {
      setBusy(false)
    }
  }

  async function handleResend() {
    setBusy(true)
    try {
      await resendVerification(form.email, form.password)
      setMessage({ type: 'success', text: 'Verification email sent again.' })
      setUnverified(false)
    } catch (error) {
      setMessage({ type: 'destructive', text: getErrorMessage(error) })
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthCard
      title="Sign in"
      description="Use your institutional ac.bd account."
      footer={
        <>
          New here?{' '}
          <Link to="/register" className="font-medium text-primary underline">
            Create an account
          </Link>
        </>
      }
    >
      {message && <Alert variant={message.type}>{message.text}</Alert>}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          id="email"
          name="email"
          type="email"
          label="Institutional email"
          autoComplete="email"
          placeholder="id@iiuc.ac.bd"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />
        <FormField
          id="password"
          name="password"
          type="password"
          label="Password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? 'Please wait…' : 'Sign in'}
        </Button>
        {unverified && (
          <Button type="button" variant="outline" className="w-full" disabled={busy} onClick={handleResend}>
            Resend verification email
          </Button>
        )}
      </form>
    </AuthCard>
  )
}
