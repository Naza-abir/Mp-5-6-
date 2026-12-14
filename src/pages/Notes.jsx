import { useState } from 'react'
import { NoteForm } from '@/components/NoteForm'
import { NoteItem } from '@/components/NoteItem'
import { PageHeading } from '@/components/PageHeading'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { useAuth } from '@/context/auth-context'
import { useNotes } from '@/hooks/useNotes'
import { getErrorMessage } from '@/lib/errors'

export default function Notes() {
  const { user } = useAuth()
  const { notes, loading, error, addNote, updateNote, deleteNote } = useNotes(user.uid)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [feedback, setFeedback] = useState(null)

  async function handleAdd(values) {
    setFeedback(null)
    await addNote(values)
    setFeedback({ type: 'success', text: 'Note added.' })
  }

  async function handleUpdate(values) {
    await updateNote(editing.id, values)
    setEditing(null)
    setFeedback({ type: 'success', text: 'Note updated.' })
  }

  async function handleDelete() {
    try {
      await deleteNote(deleting.id)
      setFeedback({ type: 'success', text: 'Note deleted.' })
    } catch (err) {
      setFeedback({ type: 'destructive', text: getErrorMessage(err) })
    }
    setDeleting(null)
  }

  return (
    <>
      <PageHeading title="My Notes" description="Only you can see these notes." />

      {feedback && <Alert variant={feedback.type} className="mb-4">{feedback.text}</Alert>}
      {error && <Alert variant="destructive" className="mb-4">{error}</Alert>}

      <div className="grid items-start gap-6 lg:grid-cols-[22rem_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Add a note</CardTitle>
          </CardHeader>
          <CardContent>
            <NoteForm submitLabel="Add note" onSubmit={handleAdd} />
          </CardContent>
        </Card>

        <section aria-label="Saved notes" className="grid gap-4 sm:grid-cols-2">
          {loading && <p className="text-muted-foreground">Loading notes…</p>}
          {!loading && !error && notes.length === 0 && (
            <Alert className="sm:col-span-2">No notes yet. Add your first note.</Alert>
          )}
          {notes.map((note) => (
            <NoteItem key={note.id} note={note} onEdit={setEditing} onDelete={setDeleting} />
          ))}
        </section>
      </div>

      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogTitle>Edit note</DialogTitle>
          <DialogDescription>Change the title or content, then save.</DialogDescription>
          {editing && (
            <NoteForm
              initialValues={{ title: editing.title, content: editing.content }}
              submitLabel="Save changes"
              onSubmit={handleUpdate}
              onCancel={() => setEditing(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(deleting)} onOpenChange={(open) => !open && setDeleting(null)}>
        <DialogContent>
          <DialogTitle>Delete this note?</DialogTitle>
          <DialogDescription className="break-words">
            “{deleting?.title}” will be removed permanently.
          </DialogDescription>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
