import { useLanguage } from '../i18n/LanguageContext';
import { Gem, Target, Zap, Rocket } from 'lucide-react';

const valueIcons = [Gem, Target, Zap, Rocket];

export default function About() {
  const { t } = useLanguage();

  return (
    <section className="about" id="about">
      <div className="section__container">
        <div className="about__layout">
          <div className="about__visual">
            <div className="about__image-block">
              <img
                src="/images/about-office.jpg"
                alt="Explore China HQ"
                className="about__image"
                loading="lazy"
              />
              <div className="about__image-overlay">
                <span className="about__image-text">Explore China HQ</span>
                <span className="about__image-sub">Guangzhou, China</span>
              </div>
            </div>
            <div className="about__floating-card about__floating-card--1">
              <span className="about__floating-number">12+</span>
              <span className="about__floating-label">{t.hero.stats.years}</span>
            </div>
            <div className="about__floating-card about__floating-card--2">
              <span className="about__floating-number">80+</span>
              <span className="about__floating-label">{t.hero.stats.countries}</span>
            </div>
          </div>

          <div className="about__content">
            <div className="section__header section__header--left">
              <span className="section__tag">ABOUT US</span>
              <h2 className="section__title">{t.about.sectionTitle}</h2>
              <p className="section__subtitle">{t.about.sectionSubtitle}</p>
            </div>

            <div className="about__text">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>

            <div className="about__values">
              {t.about.values.map((v, i) => {
                const Icon = valueIcons[i];
                return (
                  <div className="about__value" key={i}>
                    <div className="about__value-icon">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className="about__value-title">{v.title}</h4>
                      <p className="about__value-desc">{v.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
