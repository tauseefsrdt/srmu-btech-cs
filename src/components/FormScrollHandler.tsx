'use client'

import { useEffect } from 'react'

export default function FormScrollHandler() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const anchor = target?.closest?.('a[href="#form"]')
      if (!anchor) return

      e.preventDefault()
      const formEl = document.getElementById('form')
      if (!formEl) return

      const header = document.querySelector<HTMLElement>('.hd')
      const offset = (header ? header.offsetHeight : 0) + 12
      window.scrollTo({
        top: formEl.getBoundingClientRect().top + window.pageYOffset - offset,
        behavior: 'smooth',
      })

      window.setTimeout(() => {
        const fm = document.getElementById('fm')
        const nm = document.getElementById('nm')
        if (fm && fm.style.display !== 'none' && nm) {
          nm.focus({ preventScroll: true })
        }
      }, 650)
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [])

  return null
}
