import { useState } from 'react'
import { FormField } from '@/components/FormField'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { getErrorMessage } from '@/lib/errors'

const EMPTY = { title: '', content: '' }

// Used both for adding a note and for editing one (inside a dialog).
export function NoteForm({ initialValues = EMPTY, submitLabel, onSubmit, onCancel }) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [saving, setSaving] = useState(false)
  // Unique ids, because the add form and the edit dialog can be open together.
  const prefix = onCancel ? 'edit' : 'new'

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const note = { title: values.title.trim(), content: values.content.trim() }
    const found = {
      title: note.title ? '' : 'Title is required.',
      content: note.content ? '' : 'Content is required.',
    }
    setErrors(found)
    if (found.title || found.content) return

    setSaving(true)
    setSubmitError('')
    try {
      await onSubmit(note)
      setValues(EMPTY)
    } catch (error) {
      setSubmitError(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {submitError && <Alert variant="destructive">{submitError}</Alert>}
      <FormField
        id={`${prefix}-title`}
        name="title"
        label="Title"
        maxLength={100}
        placeholder="e.g. Database quiz topics"
        value={values.title}
        onChange={handleChange}
        error={errors.title}
      />
      <div className="space-y-1.5">
        <Label htmlFor={`${prefix}-content`}>Content</Label>
        <Textarea
          id={`${prefix}-content`}
          name="content"
          maxLength={2000}
          placeholder="Write your note here"
          value={values.content}
          onChange={handleChange}
          aria-invalid={Boolean(errors.content)}
        />
        <div className="flex justify-between gap-3 text-sm">
          <span className="text-destructive">{errors.content}</span>
          <span className="text-muted-foreground">{values.content.length}/2000</span>
        </div>
      </div>
      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving…' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
