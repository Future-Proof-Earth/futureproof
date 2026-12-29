import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { PAGES } from '../pages.js'

function PageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = PAGES.find(({ path }) => path === pathname) ?? PAGES[0]
    document.title = page.title
  }, [pathname])

  return null
}

export default PageTitle
