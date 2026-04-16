import { useParams, Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import {
  Package, ShieldCheck, Warehouse, Truck, Languages, FileText, Award, Settings,
  ArrowRight, CheckCircle2, MessageCircle, Search, ClipboardCheck, Ship,
  Clock, Users, Star, Zap, TrendingUp, BadgeCheck, Globe, Phone, Mail
} from 'lucide-react'

const iconMap = [Package, ShieldCheck, Warehouse, Truck, Languages, FileText, Award, Settings]

const processIcons = {
  0: [Search, ClipboardCheck, ShieldCheck, Truck],           // Supply: search, inspect, QC, ship
  1: [ClipboardCheck, Users, FileText, BadgeCheck],           // Quality: inspect, team, document, certify
  2: [Package, Warehouse, Truck, ClipboardCheck],             // Warehouse: receive, store, ship, check
  3: [MessageCircle, Truck, Globe, Phone],                    // Logistics: consult, transport, track, deliver
  4: [MessageCircle, Users, FileText, Globe],                 // Translation: consult, assign, review, deliver
  5: [FileText, ClipboardCheck, Award, Truck],                // Customs: declare, review, approve, ship
  6: [FileText, Users, Award, Mail],                          // Certificate: apply, review, approve, deliver
  7: [MessageCircle, Search, Settings, Truck],                // Custom: consult, design, produce, ship
}

const featureIcons = [Star, Zap, Users, Clock, Globe, ShieldCheck, Award, TrendingUp, BadgeCheck, MessageCircle, Package, Truck]

const serviceImages = [
  '/images/service-supply.jpg',
  '/images/service-quality.jpg',
  '/images/service-warehouse.jpg',
  '/images/service-logistics.jpg',
  '/images/service-translation.jpg',
  '/images/service-customs.jpg',
  '/images/service-certificate.jpg',
  '/images/service-custom.jpg',
]

function ServiceDetailPage() {
  const { id } = useParams()
  const { t } = useLanguage()
  const index = parseInt(id, 10)

  const service = t.serviceDetail?.[index]

  if (!service) {
    return (
      <div className="detail-page">
        <div className="section__container" style={{ textAlign: 'center', padding: '120px 0' }}>
          <h2 className="detail-hero__title">Service not found</h2>
          <Link to="/" className="btn btn--primary" style={{ marginTop: 24 }}>
            {t.page?.backToHome || 'Back to Home'}
          </Link>
        </div>
      </div>
    )
  }

  const ServiceIcon = iconMap[index] || Package

  return (
    <div className="detail-page">
      {/* Hero Banner with Image */}
      <section className="detail-hero detail-hero--with-image">
        <div className="detail-hero__bg">
          <img src={serviceImages[index]} alt={service.title} />
          <div className="detail-hero__bg-overlay" />
        </div>
        <div className="section__container">
          <nav className="detail-hero__breadcrumb">
            <Link to="/">{t.nav?.home || 'Home'}</Link>
            <span>/</span>
            <Link to="/#services">{t.nav?.services || 'Services'}</Link>
            <span>/</span>
            <span className="current">{service.title}</span>
          </nav>
          <div className="detail-hero__icon">
            <ServiceIcon size={32} />
          </div>
          <h1 className="detail-hero__title">{service.title}</h1>
          <p className="detail-hero__subtitle">{service.subtitle}</p>
        </div>
      </section>

      {/* Description Section */}
      <section className="detail-section">
        <div className="section__container">
          <h2 className="detail-section__title">{t.page?.ourFeatures || 'Our Features'}</h2>
          <p className="detail-section__desc">{service.description}</p>

          {/* Features Grid with Icons */}
          <div className="detail-features">
            {service.features.map((feature, i) => {
              const FIcon = featureIcons[i % featureIcons.length]
              return (
                <div className="detail-feature-card" key={i}>
                  <div className="detail-feature-card__icon">
                    <FIcon size={20} />
                  </div>
                  <div className="detail-feature-card__content">
                    <h3 className="detail-feature-card__title">{feature.title}</h3>
                    <p className="detail-feature-card__desc">{feature.desc}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service Stats */}
      <section className="detail-section detail-section--alt">
        <div className="section__container">
          <div className="detail-service-stats">
            <div className="detail-service-stat">
              <span className="detail-service-stat__number">500+</span>
              <span className="detail-service-stat__label">{t.page?.cooperativeSuppliers || '合作供应商'}</span>
            </div>
            <div className="detail-service-stat">
              <span className="detail-service-stat__number">98%</span>
              <span className="detail-service-stat__label">{t.page?.qualityRate || '合格率'}</span>
            </div>
            <div className="detail-service-stat">
              <span className="detail-service-stat__number">24h</span>
              <span className="detail-service-stat__label">{t.page?.responseTime || '响应时间'}</span>
            </div>
            <div className="detail-service-stat">
              <span className="detail-service-stat__number">80+</span>
              <span className="detail-service-stat__label">{t.page?.exportCountries || '出口国家'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="detail-section detail-section--alt">
        <div className="section__container">
          <div className="section__header">
            <span className="section__tag">{t.page?.ourProcess || 'Our Process'}</span>
            <h2 className="section__title">{t.page?.ourProcess || 'Our Process'}</h2>
          </div>
          <div className="detail-process">
            {service.process.map((step, i) => {
              const StepIcon = processIcons[index]?.[i] || CheckCircle2
              return (
                <div className="detail-process__step" key={i}>
                  <div className="detail-process__number">
                    <StepIcon size={22} />
                  </div>
                  <div className="detail-process__connector" />
                  <h3 className="detail-process__title">{step.title}</h3>
                  <p className="detail-process__desc">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="detail-section">
        <div className="section__container">
          <div className="section__header">
            <span className="section__tag">{t.page?.relatedServices || 'Related Services'}</span>
            <h2 className="section__title">{t.page?.relatedServices || 'Related Services'}</h2>
          </div>
          <div className="detail-related-services">
            {t.serviceDetail?.map((s, i) => {
              const SIcon = iconMap[i] || Package
              return (
                <Link
                  key={i}
                  to={`/service/${i}`}
                  className={`detail-related-service${i === index ? ' detail-related-service--active' : ''}`}
                >
                  <div className="detail-related-service__image">
                    <img src={serviceImages[i]} alt={s.title} loading="lazy" />
                  </div>
                  <div className="detail-related-service__content">
                    <div className="detail-related-service__icon">
                      <SIcon size={18} />
                    </div>
                    <h4 className="detail-related-service__title">{s.title}</h4>
                  </div>
                </Link>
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
              <Link to="/#services" className="btn btn--outline-white btn--large">
                {t.page?.viewAll || 'View All Services'}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServiceDetailPage
