import { useEffect } from 'react'
import { matchPath, useLocation } from 'react-router-dom'
import { NOT_FOUND_TITLE, PAGES } from '../pages.js'

function PageTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = PAGES.find(({ path }) => matchPath(path, pathname))?.title ?? NOT_FOUND_TITLE
  }, [pathname])

  return null
}

export default PageTitle
