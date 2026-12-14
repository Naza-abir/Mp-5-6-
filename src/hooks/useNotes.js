import { useEffect, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '@/lib/firebase'
import { getErrorMessage } from '@/lib/errors'

const COLLECTION = 'notes'

export function useNotes(userId) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // Only this user's documents are requested; the rules enforce the same limit.
    const ownNotes = query(collection(db, COLLECTION), where('userId', '==', userId))

    return onSnapshot(
      ownNotes,
      (snapshot) => {
        const list = snapshot.docs.map((item) => ({
          id: item.id,
          ...item.data({ serverTimestamps: 'estimate' }),
        }))
        // Sorted here so that no composite index is needed.
        list.sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0))
        setNotes(list)
        setError('')
        setLoading(false)
      },
      (err) => {
        setError(getErrorMessage(err))
        setLoading(false)
      },
    )
  }, [userId])

  function addNote({ title, content }) {
    return addDoc(collection(db, COLLECTION), {
      title,
      content,
      userId,
      createdAt: serverTimestamp(),
    })
  }

  function updateNote(id, { title, content }) {
    return updateDoc(doc(db, COLLECTION, id), { title, content })
  }

  function deleteNote(id) {
    return deleteDoc(doc(db, COLLECTION, id))
  }

  return { notes, loading, error, addNote, updateNote, deleteNote }
}
