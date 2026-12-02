import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import WorkWithRen from './WorkWithRen'

export default function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased dark:bg-ink dark:text-white">
      <Header />
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-14 px-4 pt-2 pb-28 sm:gap-16 sm:px-6 sm:pb-32">
        <Outlet />
        <Footer />
      </main>
      <WorkWithRen />
    </div>
  )
}
