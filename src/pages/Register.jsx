import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthCard } from '@/components/AuthCard'
import { FormField } from '@/components/FormField'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'
import { getErrorMessage } from '@/lib/errors'
import { validateEmail } from '@/lib/validation'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [busy, setBusy] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const found = {
      email: validateEmail(form.email),
      password: form.password.length >= 8 ? '' : 'Password must be at least 8 characters.',
      confirm: form.confirm === form.password ? '' : 'Passwords do not match.',
    }
    setErrors(found)
    if (found.email || found.password || found.confirm) return

    setBusy(true)
    setSubmitError('')
    try {
      await register(form.email, form.password)
      navigate('/login', { replace: true, state: { registered: true, email: form.email.trim() } })
    } catch (error) {
      setSubmitError(getErrorMessage(error))
      setBusy(false)
    }
  }

  return (
    <AuthCard
      title="Create an account"
      description="A verification link will be sent to your institutional email."
      footer={
        <>
          Already registered?{' '}
          <Link to="/login" className="font-medium text-primary underline">
            Sign in
          </Link>
        </>
      }
    >
      {submitError && <Alert variant="destructive">{submitError}</Alert>}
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
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />
        <FormField
          id="confirm"
          name="confirm"
          type="password"
          label="Confirm password"
          autoComplete="new-password"
          value={form.confirm}
          onChange={handleChange}
          error={errors.confirm}
        />
        <Button type="submit" className="w-full" disabled={busy}>
          {busy ? 'Creating account…' : 'Register'}
        </Button>
      </form>
    </AuthCard>
  )
}
