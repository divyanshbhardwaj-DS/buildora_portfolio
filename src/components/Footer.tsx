import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { siteConfig } from '../config/site'
import { navItems, services } from '../data/content'
import { Logo } from './ui/Logo'
import { Magnetic } from './ui/Magnetic'
import { SocialLinks } from './ui/SocialLinks'
import styles from './Footer.module.css'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer} aria-labelledby="footer-heading">
      <span className={styles.watermark} aria-hidden="true">
        Buildora
      </span>

      <div className={`container ${styles.inner}`}>
        <h2 id="footer-heading" className="srOnly">
          Buildora Studio footer
        </h2>

        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo size="lg" />
            <p className={styles.tagline}>
              A digital development studio designing and building fast, elegant websites, apps and
              cloud products that help ambitious businesses grow.
            </p>
            <SocialLinks />
          </div>

          <nav aria-label="Footer navigation">
            <h3 className={styles.colTitle}>Explore</h3>
            <ul className={styles.links}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className={styles.link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className={styles.colTitle}>Services</h3>
            <ul className={styles.links}>
              {services.map((service) => (
                <li key={service.id}>
                  <a href="#services" className={styles.link}>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.contactCol}>
            <h3 className={styles.colTitle}>Start a project</h3>
            <p className={styles.contactText}>
              Have an idea you want to bring to life? Tell us where you want to go — we will help
              you get there.
            </p>
            <a href={`mailto:${siteConfig.email}`} className={styles.emailLink}>
              <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
              {siteConfig.email}
            </a>
            <Magnetic strength={6} className={styles.cta}>
              <a href="#contact" className="btn btn--primary btn--sm">
                Let&apos;s Talk
                <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © {YEAR} {siteConfig.name}. All rights reserved.
          </span>
          <div className={styles.bottomMeta}>
            <span className={styles.statusDot}>Available for new projects</span>
            <a href="#home" className={styles.toTop} aria-label="Back to top of page">
              Back to top
              <ArrowUp size={15} strokeWidth={2.1} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
