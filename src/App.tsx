import { useEffect } from 'react'
import './App.css'
import './pages/ThankYouPage.css'
import HomePage from './pages/HomePage'
import ThankYouPage from './pages/ThankYouPage'
import { captureGclidFromUrl } from './utils/gclid'

function App() {
  useEffect(() => {
    captureGclidFromUrl()
  }, [])

  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '')
  const pathname = window.location.pathname.replace(/\/+$/, '')
  const isThankYouPage = pathname === `${basePath}/thank-you`

  return isThankYouPage ? <ThankYouPage /> : <HomePage />
}

export default App
