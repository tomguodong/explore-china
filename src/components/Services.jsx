import { useLanguage } from '../i18n/LanguageContext';
import { useNavigate } from 'react-router-dom';
import {
  Package, ShieldCheck, Warehouse, Truck, Languages, FileText, Award, Settings,
  ArrowRight
} from 'lucide-react';

const iconMap = {
  0: Package, 1: ShieldCheck, 2: Warehouse, 3: Truck,
  4: Languages, 5: FileText, 6: Award, 7: Settings,
};

const allServiceImages = [
  '/images/service-supply.jpg',
  '/images/service-quality.jpg',
  '/images/service-warehouse.jpg',
  '/images/service-logistics.jpg',
  '/images/service-translation.jpg',
  '/images/service-customs.jpg',
  '/images/service-certificate.jpg',
  '/images/service-custom.jpg',
];

export default function Services() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section className="services" id="services">
      <div className="section__container">
        <div className="section__header">
          <span className="section__tag">SERVICES</span>
          <h2 className="section__title">{t.services.sectionTitle}</h2>
          <p className="section__subtitle">{t.services.sectionSubtitle}</p>
        </div>

        {/* All services with images - 2x4 grid */}
        <div className="services__featured">
          {t.services.items.map((item, i) => {
            const Icon = iconMap[i];
            return (
              <div
                className="services__featured-card"
                key={i}
                onClick={() => navigate(`/service/${i}`)}
              >
                <div className="services__featured-image">
                  <img
                    src={allServiceImages[i]}
                    alt={item.title}
                    loading="lazy"
                  />
                  <div className="services__featured-overlay" />
                </div>
                <div className="services__featured-content">
                  <div className="services__featured-icon">
                    <Icon size={24} />
                  </div>
                  <h3 className="services__featured-title">{item.title}</h3>
                  <p className="services__featured-desc">{item.desc}</p>
                  <span className="services__featured-link">
                    {t.page?.learnMore || '了解更多'}
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
