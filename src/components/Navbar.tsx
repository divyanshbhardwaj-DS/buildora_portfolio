import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { navItems, sectionIds } from '../data/content'
import { siteConfig } from '../config/site'
import { useScrolled } from '../hooks/useScrolled'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useDialog } from '../hooks/useDialog'
import { Logo } from './ui/Logo'
import { Magnetic } from './ui/Magnetic'
import { SocialLinks } from './ui/SocialLinks'
import styles from './Navbar.module.css'

export function Navbar() {
  const scrolled = useScrolled(24)
  const activeSection = useScrollSpy(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const panelRef = useRef<HTMLDivElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)

  useDialog(menuOpen, closeMenu, panelRef, menuBtnRef)

  /* Scroll progress indicator, written straight to the DOM to avoid re-renders. */
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const bar = progressRef.current
      if (!bar) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      bar.style.transform = `scaleX(${progress.toFixed(4)})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  /* Automatically close the overlay if the viewport grows to desktop size. */
  useEffect(() => {
    if (!menuOpen) return
    const mq = window.matchMedia('(min-width: 1041px)')
    const onChange = () => {
      if (mq.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [menuOpen])

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ''} ${menuOpen ? styles.menuOpen : ''}`}
    >
      <div className={styles.progressTrack} aria-hidden="true">
        <span ref={progressRef} className={styles.progressBar} />
      </div>

      <div className={`container ${styles.inner}`}>
        <a
          href="#home"
          className={styles.brand}
          aria-label={`${siteConfig.name} — back to top`}
          onClick={closeMenu}
        >
          <Logo />
        </a>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Magnetic className={styles.ctaWrap}>
            <a href="#contact" className="btn btn--primary btn--sm">
              Let&apos;s Talk
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </Magnetic>

          <button
            ref={menuBtnRef}
            type="button"
            className={`${styles.menuBtn} ${menuOpen ? styles.menuBtnOpen : ''}`}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={styles.menuIcon} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          ref={panelRef}
          className={styles.mobile}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          tabIndex={-1}
        >
          <nav aria-label="Mobile primary">
            <ul className={styles.mobileList}>
              {navItems.map((item, index) => {
                const isActive = activeSection === item.id
                return (
                  <li
                    key={item.id}
                    className={styles.mobileItem}
                    style={{ '--i': index } as CSSProperties}
                  >
                    <a
                      href={`#${item.id}`}
                      className={`${styles.mobileLink} ${isActive ? styles.mobileActive : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={closeMenu}
                    >
                      <span className={styles.mobileIndex}>0{index + 1}</span>
                      <span>{item.label}</span>
                      <ArrowUpRight size={22} aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className={styles.mobileFoot}>
            <a href="#contact" className="btn btn--primary btn--lg btn--block" onClick={closeMenu}>
              Start a project
              <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
            </a>
            <div className={styles.mobileContact}>
              <a href={`mailto:${siteConfig.email}`} className={styles.mobileMail}>
                {siteConfig.email}
              </a>
              <SocialLinks size="sm" />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
