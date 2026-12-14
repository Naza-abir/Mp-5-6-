import { useState } from 'react'
import { Link } from 'react-router-dom'
import { NoteItem } from '@/components/NoteItem'
import { PageHeading } from '@/components/PageHeading'
import { SummaryCard } from '@/components/SummaryCard'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'
import { useNotes } from '@/hooks/useNotes'
import { formatDate } from '@/lib/format'

const WEEK = 7 * 24 * 60 * 60 * 1000

export default function Dashboard() {
  const { user } = useAuth()
  const { notes, loading, error } = useNotes(user.uid)
  const [weekStart] = useState(() => Date.now() - WEEK)

  const recentCount = notes.filter((note) => (note.createdAt?.toMillis() ?? Date.now()) >= weekStart).length
  const latest = notes[0]

  return (
    <>
      <PageHeading
        title="Dashboard"
        description={`Welcome, ${user.email}`}
        action={
          <Button asChild>
            <Link to="/notes">Manage notes</Link>
          </Button>
        }
      />

      {error && <Alert variant="destructive" className="mb-4">{error}</Alert>}

      <section aria-label="Overview" className="grid gap-4 sm:grid-cols-3">
        <SummaryCard label="Total notes" value={loading ? '…' : notes.length} />
        <SummaryCard label="Added in the last 7 days" value={loading ? '…' : recentCount} />
        <SummaryCard
          label="Latest note"
          value={loading ? '…' : (latest?.title ?? 'None yet')}
          hint={latest && formatDate(latest.createdAt)}
        />
      </section>

      <h2 className="mb-3 mt-8 text-lg font-semibold">Recent notes</h2>
      {!loading && notes.length === 0 ? (
        <Alert>You have no notes yet. Open My Notes to add your first one.</Alert>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {notes.slice(0, 3).map((note) => (
            <NoteItem key={note.id} note={note} />
          ))}
        </div>
      )}
    </>
  )
}
