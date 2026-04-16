import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import {
  Factory, Shield, Truck, Users, Languages, Headphones,
  CheckCircle2, ArrowRight, Star, Zap, TrendingUp,
  Award, Globe, Clock, BadgeCheck, Target, Heart
} from 'lucide-react'

const advantageIcons = [Factory, Shield, Truck, Users, Languages, Headphones]

function WhyUsPage() {
  const { t } = useLanguage()
  const whyUs = t.whyUsDetail

  if (!whyUs) {
    return (
      <div className="detail-page">
        <div className="section__container" style={{ textAlign: 'center', padding: '120px 0' }}>
          <h2 className="detail-hero__title">Page not found</h2>
          <Link to="/" className="btn btn--primary" style={{ marginTop: 24 }}>
            {t.page?.backToHome || 'Back to Home'}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="detail-page">
      {/* Hero Banner with Image */}
      <section className="detail-hero detail-hero--with-image">
        <div className="detail-hero__bg">
          <img src="/images/why-us-bg.jpg" alt={whyUs.title} />
          <div className="detail-hero__bg-overlay" />
        </div>
        <div className="section__container">
          <nav className="detail-hero__breadcrumb">
            <Link to="/">{t.nav?.home || 'Home'}</Link>
            <span>/</span>
            <span className="current">{whyUs.title}</span>
          </nav>
          <h1 className="detail-hero__title">{whyUs.title}</h1>
          <p className="detail-hero__subtitle">{whyUs.subtitle}</p>
        </div>
      </section>

      {/* Advantages Grid */}
      <section className="detail-section">
        <div className="section__container">
          <div className="section__header">
            <span className="section__tag">{whyUs.title}</span>
            <h2 className="section__title">{whyUs.subtitle}</h2>
          </div>
          <div className="why-us-detail__grid">
            {whyUs.items.map((item, i) => {
              const Icon = advantageIcons[i] || Shield
              return (
                <div className="detail-advantage detail-advantage--enhanced" key={i}>
                  <div className="detail-advantage__header">
                    <div className="detail-advantage__number">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="detail-advantage__icon">
                      <Icon size={22} />
                    </div>
                  </div>
                  <h3 className="detail-advantage__title">{item.title}</h3>
                  <p className="detail-advantage__desc">{item.desc}</p>
                  <ul className="detail-advantage__features">
                    {item.features.map((feature, j) => (
                      <li key={j}>
                        <CheckCircle2 size={14} className="detail-advantage__check" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="detail-section detail-section--alt">
        <div className="section__container">
          <div className="detail-service-stats">
            <div className="detail-service-stat">
              <span className="detail-service-stat__number">12+</span>
              <span className="detail-service-stat__label">{t.hero?.stats?.years || '年行业经验'}</span>
            </div>
            <div className="detail-service-stat">
              <span className="detail-service-stat__number">10,000+</span>
              <span className="detail-service-stat__label">{t.hero?.stats?.products || '优质产品'}</span>
            </div>
            <div className="detail-service-stat">
              <span className="detail-service-stat__number">80+</span>
              <span className="detail-service-stat__label">{t.hero?.stats?.countries || '覆盖国家'}</span>
            </div>
            <div className="detail-service-stat">
              <span className="detail-service-stat__number">98%</span>
              <span className="detail-service-stat__label">{t.hero?.stats?.satisfaction || '客户满意度'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Client Promise */}
      <section className="detail-section">
        <div className="section__container">
          <div className="section__header">
            <span className="section__tag">{t.page?.clientPromise || 'OUR PROMISE'}</span>
            <h2 className="section__title">{t.page?.clientPromise || '我们的承诺'}</h2>
          </div>
          <div className="detail-promise-grid">
            {[
              { icon: Shield, title: t.page?.promiseQuality || '品质承诺', desc: t.page?.promiseQualityDesc || '所有产品均经过严格质检，不合格全额退款' },
              { icon: Clock, title: t.page?.promiseDelivery || '交期承诺', desc: t.page?.promiseDeliveryDesc || '承诺交期内交付，延期按天赔偿' },
              { icon: Headphones, title: t.page?.promiseService || '服务承诺', desc: t.page?.promiseServiceDesc || '7×24小时在线客服，随时响应您的需求' },
              { icon: Heart, title: t.page?.promisePartner || '伙伴承诺', desc: t.page?.promisePartnerDesc || '不仅做供应商，更做您长期可靠的贸易伙伴' },
            ].map((item, i) => {
              const PIcon = item.icon
              return (
                <div className="detail-promise-card" key={i}>
                  <div className="detail-promise-card__icon">
                    <PIcon size={24} />
                  </div>
                  <h3 className="detail-promise-card__title">{item.title}</h3>
                  <p className="detail-promise-card__desc">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta__bg">
          <div className="cta__bg-gradient" />
        </div>
        <div className="section__container">
          <div className="cta__content">
            <h2 className="cta__title">{t.cta?.title || 'Ready to Get Started?'}</h2>
            <p className="cta__subtitle">{t.cta?.subtitle || 'Contact us today to discuss your needs.'}</p>
            <div className="cta__actions">
              <Link to="/#contact" className="btn btn--white btn--large">
                {t.nav?.contact || 'Contact Us'}
              </Link>
              <Link to="/" className="btn btn--outline-white btn--large">
                {t.page?.learnMore || 'Learn More'}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default WhyUsPage
