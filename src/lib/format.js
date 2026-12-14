// createdAt is a Firestore Timestamp.
export function formatDate(timestamp) {
  if (!timestamp) return 'Just now'
  return timestamp.toDate().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
