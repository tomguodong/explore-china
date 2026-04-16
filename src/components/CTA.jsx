import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import { ArrowRight, Download } from 'lucide-react';
import ContactModal from './ContactModal';

export default function CTA() {
  const { t } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [showModal, setShowModal] = useState(false);

  const handleNavClick = (e, href) => {
    if (isHome && href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="cta">
      <div className="cta__bg">
        <div className="cta__bg-gradient"></div>
      </div>
      <div className="section__container">
        <div className="cta__content">
          <h2 className="cta__title">{t.cta.title}</h2>
          <p className="cta__subtitle">{t.cta.subtitle}</p>
          <div className="cta__actions">
            <button className="btn btn--white" onClick={() => setShowModal(true)}>
              {t.cta.btn1}
              <ArrowRight size={18} />
            </button>
            <button className="btn btn--outline-white" onClick={() => setShowModal(true)}>
              <Download size={18} />
              {t.cta.btn2}
            </button>
          </div>
        </div>
      </div>
      <ContactModal isOpen={showModal} onClose={() => setShowModal(false)} title={t.cta.btn1} />
    </section>
  );
}
