const MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists. Please sign in.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/invalid-email': 'That email address is not valid.',
  'auth/weak-password': 'Choose a stronger password.',
  'auth/too-many-requests': 'Too many attempts. Please wait a few minutes and try again.',
  'auth/network-request-failed': 'Network problem. Check your connection and try again.',
  'auth/operation-not-allowed': 'Email/password sign-in is not enabled in Firebase.',
  'permission-denied': 'Permission denied. Check that the Firestore rules are published.',
  unavailable: 'The service is unreachable. Check your connection.',
}

export function getErrorMessage(error) {
  return MESSAGES[error?.code] ?? error?.message ?? 'Something went wrong. Please try again.'
}
