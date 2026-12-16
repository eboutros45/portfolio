import './setup'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { SectionLink } from '../../components/SectionLink'
import { site } from '../../content/site'
import { scrollToTop } from '../../lib/scroll'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export default function SignalNav() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="ed-nav">
      <nav className="ed-wrap ed-nav__row" aria-label="Primary">
        <Link
          to="/"
          className="ed-nav__brand"
          onClick={(e) => {
            if (pathname === '/') {
              e.preventDefault()
              scrollToTop()
            }
          }}
        >
          {site.name}
          <span aria-hidden>.</span>
        </Link>
        <button
          className="ed-nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <ul className={open ? 'ed-nav__links is-open' : 'ed-nav__links'}>
          {links.map((link, i) => (
            <li key={link.id}>
              <SectionLink to={link.id}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {link.label}
              </SectionLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
