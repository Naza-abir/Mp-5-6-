// Accepts name@ac.bd and institutional subdomains such as name@iiuc.ac.bd.
const INSTITUTIONAL_EMAIL = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i

export function isInstitutionalEmail(email) {
  return INSTITUTIONAL_EMAIL.test((email ?? '').trim())
}

export function validateEmail(email) {
  if (!email.trim()) return 'Email is required.'
  if (!isInstitutionalEmail(email)) {
    return 'Use your institutional email ending in ac.bd (for example, id@iiuc.ac.bd).'
  }
  return ''
}
