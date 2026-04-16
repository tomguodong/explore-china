import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { languageFlags } from '../i18n/translations';
import { Menu, X, Globe, ChevronDown, ShoppingCart, Store, User } from 'lucide-react';
import ContactModal from './ContactModal';

export default function Navbar() {
  const { t, lang, changeLang, languageNames } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (e, href) => {
    if (isHome && href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { key: 'home', href: '/' },
    { key: 'products', href: isHome ? '#products' : '/#products' },
    { key: 'services', href: isHome ? '#services' : '/#services' },
    { key: 'about', href: isHome ? '#about' : '/#about' },
    { key: 'contact', href: isHome ? '#contact' : '/#contact' },
  ];

  const isActive = (key) => {
    if (key === 'home') return location.pathname === '/' && !location.hash;
    if (location.pathname.startsWith('/service')) return key === 'services';
    if (location.pathname.startsWith('/product')) return key === 'products';
    if (location.hash === `#${key}`) return true;
    return false;
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          <img src="/images/logo.jpg" alt="Explore China" className="navbar__logo-img" />
          <span className="navbar__logo-text">Explore <span className="navbar__logo-highlight">China</span></span>
        </Link>

        <div className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.key}
              to={link.href}
              className={`navbar__link ${isActive(link.key) ? 'navbar__link--active' : ''}`}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {t.nav[link.key]}
            </Link>
          ))}
        </div>

        <div className="navbar__actions">
          <div className="navbar__lang" onClick={() => setLangOpen(!langOpen)}>
            <Globe size={16} />
            <span>{languageFlags[lang]} {languageNames[lang]}</span>
            <ChevronDown size={14} />
            {langOpen && (
              <div className="navbar__lang-dropdown">
                {Object.entries(languageNames).map(([code, name]) => (
                  <button
                    key={code}
                    className={`navbar__lang-option ${lang === code ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      changeLang(code);
                      setLangOpen(false);
                    }}
                  >
                    <span>{languageFlags[code]}</span>
                    <span>{name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link to="/account" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '10px', color: 'var(--color-text-secondary)', transition: 'all 0.2s', textDecoration: 'none' }} title="个人中心"
            onMouseEnter={e => { e.currentTarget.style.color = '#C41E3A'; e.currentTarget.style.background = 'rgba(196,30,58,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.background = 'transparent'; }}>
            <User size={18} />
          </Link>

          <Link to="/shop/cart" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '10px', color: 'var(--color-text-secondary)', transition: 'all 0.2s', textDecoration: 'none', position: 'relative' }} title="购物车"
            onMouseEnter={e => { e.currentTarget.style.color = '#C41E3A'; e.currentTarget.style.background = 'rgba(196,30,58,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--color-text-secondary)'; e.currentTarget.style.background = 'transparent'; }}>
            <ShoppingCart size={18} />
          </Link>

          <Link to="/shop" className="btn btn--shop btn--sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '10px', fontSize: '14px', fontWeight: 600, textDecoration: 'none', background: 'linear-gradient(135deg, #D4A853 0%, #B8922F 100%)', color: 'white', border: 'none', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' }}>
            <Store size={16} />
            {t.nav?.goShop || '去商城'}
          </Link>

          <button className="btn btn--primary btn--sm" onClick={() => setShowModal(true)}>
            {t.nav.getQuote}
          </button>

          <button className="navbar__mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <ContactModal isOpen={showModal} onClose={() => setShowModal(false)} title={t.nav.getQuote} />
    </nav>
  );
}
