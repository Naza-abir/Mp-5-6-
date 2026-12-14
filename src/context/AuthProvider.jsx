import { useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { AuthContext } from '@/context/auth-context'
import { auth, isFirebaseConfigured } from '@/lib/firebase'
import { isInstitutionalEmail, validateEmail } from '@/lib/validation'

function assertReady(email) {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase is not configured. Add the values to your .env file.')
  }
  const problem = validateEmail(email)
  if (problem) throw new Error(problem)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // Stays true until Firebase has restored (or ruled out) a saved session,
  // so a page refresh does not bounce a valid user to /login.
  const [loading, setLoading] = useState(isFirebaseConfigured)

  useEffect(() => {
    if (!isFirebaseConfigured) return undefined
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
  }, [])

  const isAllowed = Boolean(user?.emailVerified && isInstitutionalEmail(user.email))

  async function register(email, password) {
    assertReady(email)
    const { user: newUser } = await createUserWithEmailAndPassword(auth, email.trim(), password)
    try {
      await sendEmailVerification(newUser)
    } finally {
      // The account cannot be used until the email is verified.
      await signOut(auth)
    }
  }

  // Returns 'ok' or 'unverified'.
  async function login(email, password) {
    assertReady(email)
    const { user: signedIn } = await signInWithEmailAndPassword(auth, email.trim(), password)
    await signedIn.reload()

    if (!signedIn.emailVerified) {
      await signOut(auth)
      return 'unverified'
    }
    // Refresh the token so Firestore rules see email_verified = true.
    await signedIn.getIdToken(true)
    setUser(auth.currentUser)
    return 'ok'
  }

  async function resendVerification(email, password) {
    assertReady(email)
    const { user: signedIn } = await signInWithEmailAndPassword(auth, email.trim(), password)
    // Verified in the meantime: keep the session, the route guard opens the workspace.
    if (signedIn.emailVerified) return
    try {
      await sendEmailVerification(signedIn)
    } finally {
      await signOut(auth)
    }
  }

  async function logout() {
    if (isFirebaseConfigured) await signOut(auth)
  }

  const value = { user, loading, isAllowed, register, login, resendVerification, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
