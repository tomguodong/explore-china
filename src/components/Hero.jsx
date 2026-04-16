import { useLanguage } from '../i18n/LanguageContext';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const { t } = useLanguage();

  const handleScroll = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <div className="hero__bg">
        <div className="hero__bg-gradient"></div>
        <div className="hero__bg-pattern"></div>
        <div className="hero__bg-glow hero__bg-glow--1"></div>
        <div className="hero__bg-glow hero__bg-glow--2"></div>
      </div>

      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot"></span>
          {t.hero.badge}
        </div>

        <h1 className="hero__title">
          {t.hero.title}
          <br />
          <span className="hero__title-highlight">{t.hero.titleHighlight}</span>
        </h1>

        <p className="hero__subtitle">{t.hero.subtitle}</p>

        <div className="hero__actions">
          <a href="#products" className="btn btn--primary" onClick={(e) => handleScroll(e, '#products')}>
            {t.hero.cta1}
            <ArrowRight size={18} />
          </a>
          <a href="#services" className="btn btn--ghost" onClick={(e) => handleScroll(e, '#services')}>
            <Play size={16} />
            {t.hero.cta2}
          </a>
        </div>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-number">10,000+</span>
            <span className="hero__stat-label">{t.hero.stats.products}</span>
          </div>
          <div className="hero__stat-divider"></div>
          <div className="hero__stat">
            <span className="hero__stat-number">80+</span>
            <span className="hero__stat-label">{t.hero.stats.countries}</span>
          </div>
          <div className="hero__stat-divider"></div>
          <div className="hero__stat">
            <span className="hero__stat-number">12+</span>
            <span className="hero__stat-label">{t.hero.stats.years}</span>
          </div>
          <div className="hero__stat-divider"></div>
          <div className="hero__stat">
            <span className="hero__stat-number">98%</span>
            <span className="hero__stat-label">{t.hero.stats.satisfaction}</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
}
