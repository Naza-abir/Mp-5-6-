import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDate } from '@/lib/format'

export function NoteItem({ note, onEdit, onDelete }) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="break-words">{note.title}</CardTitle>
        <CardDescription>{formatDate(note.createdAt)}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="whitespace-pre-wrap break-words text-sm">{note.content}</p>
      </CardContent>
      {(onEdit || onDelete) && (
        <CardFooter>
          {onEdit && (
            <Button variant="outline" size="sm" onClick={() => onEdit(note)}>
              Edit
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              className="text-destructive"
              onClick={() => onDelete(note)}
            >
              Delete
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  )
}
