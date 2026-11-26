const GCLID_STORAGE_KEY = 'gclid'

export function getStoredGclid(): string {
  try {
    return window.sessionStorage.getItem(GCLID_STORAGE_KEY) ?? ''
  } catch (error) {
    console.error('Unable to read GCLID from session storage.', error)
    return ''
  }
}

export function captureGclidFromUrl(): string {
  const gclid = new URLSearchParams(window.location.search).get('gclid')
  if (gclid) {
    try {
      window.sessionStorage.setItem(GCLID_STORAGE_KEY, gclid)
    } catch (error) {
      console.error('Unable to store GCLID in session storage.', error)
    }
  }
  return getStoredGclid()
}
