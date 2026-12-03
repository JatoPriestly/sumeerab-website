import { useEffect, useRef, useState } from 'react';
import { About, Contact, Credentials, Hero, Services } from './CompanySections.jsx';

const navigation = [
  { href: '#services', label: 'What we do' },
  { href: '#about', label: 'About us' },
  { href: '#contact', label: 'Contact' },
];

function BrandLink() {
  return (
    <a className="brand" href="#top" aria-label="SUMEERAB INTEGRATED SERVICES home">
      <span className="brand-mark" aria-hidden="true"><span /></span>
      <span className="brand-text"><strong>SUMEERAB</strong><span>INTEGRATED SERVICES</span></span>
    </a>
  );
}

function SiteHeader() {
  const [hasMenu, setHasMenu] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef(null);

  // Keep the navigation visible until the mobile toggle is interactive.
  useEffect(() => {
    setHasMenu(true);
  }, []);

  function closeMenuOnEscape(event) {
    if (event.key === 'Escape' && isMenuOpen) {
      setMenuOpen(false);
      menuToggle.current.focus();
    }
  }

  return (
    <header className={hasMenu ? 'site-header has-menu-toggle' : 'site-header'} id="top" onKeyDown={closeMenuOnEscape}>
      <div className="container header-inner">
        <BrandLink />
        <button
          ref={menuToggle}
          className="menu-toggle"
          type="button"
          aria-controls="site-navigation"
          aria-expanded={isMenuOpen}
          hidden={!hasMenu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu <span className="icon icon-menu" aria-hidden="true" />
        </button>
        <nav className={isMenuOpen ? 'site-nav is-open' : 'site-nav'} id="site-navigation" aria-label="Main navigation">
          <ul className="site-nav-list">
            {navigation.map(({ href, label }) => (
              <li key={href}><a href={href} onClick={() => setMenuOpen(false)}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <a className="header-contact button" href="#contact">Find our office</a>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-main">
          <BrandLink />
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© SUMEERAB INTEGRATED SERVICES</p>
          <p>Kaduna, Nigeria <span aria-hidden="true">·</span> BN 3805714</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Credentials />
        <Services />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
