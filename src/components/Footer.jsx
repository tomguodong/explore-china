import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleNavClick = (e, href) => {
    if (isHome && href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sectionLink = (hash) => isHome ? hash : `/${hash}`;

  return (
    <footer className="footer">
      <div className="section__container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <img src="/images/logo.jpg" alt="Explore China" className="footer__logo-img" />
              <span className="footer__logo-text">Explore <span>China</span></span>
            </Link>
            <p className="footer__desc">{t.footer.desc}</p>
            <div className="footer__social">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Facebook">f</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Twitter">𝕏</a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="LinkedIn">in</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer__social-link" aria-label="Instagram">📷</a>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">{t.footer.quickLinks}</h4>
            <ul className="footer__links">
              <li><Link to="/">{t.nav.home}</Link></li>
              <li><Link to={sectionLink('#products')} onClick={(e) => handleNavClick(e, sectionLink('#products'))}>{t.nav.products}</Link></li>
              <li><Link to={sectionLink('#about')} onClick={(e) => handleNavClick(e, sectionLink('#about'))}>{t.nav.about}</Link></li>
              <li><Link to={sectionLink('#contact')} onClick={(e) => handleNavClick(e, sectionLink('#contact'))}>{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">{t.footer.services}</h4>
            <ul className="footer__links">
              {t.services.items.slice(0, 5).map((item, i) => (
                <li key={i}><Link to={`/service/${i}`}>{item.title}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">{t.footer.contactUs}</h4>
            <ul className="footer__contact-list">
              <li>
                <MapPin size={14} />
                <span>{t.contact.info.address}</span>
              </li>
              <li>
                <Mail size={14} />
                <a href="mailto:gwt1502@163.com" className="footer__contact-link">gwt1502@163.com</a>
              </li>
              <li>
                <Phone size={14} />
                <span>{t.contact.info.phone}</span>
              </li>
              <li>
                <MessageCircle size={14} />
                <a href="https://wa.me/8613923658328" target="_blank" rel="noopener noreferrer" className="footer__contact-link">WhatsApp: +86 139 2365 8328</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{t.footer.copyright}</p>
          <div className="footer__bottom-links">
            <a href="/privacy">{t.footer.privacy}</a>
            <a href="/terms">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
