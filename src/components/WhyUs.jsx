import { useLanguage } from '../i18n/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { Factory, Shield, Truck, Users, Languages, Headphones } from 'lucide-react';

const iconMap = [Factory, Shield, Truck, Users, Languages, Headphones];

const advantageImages = [
  '/images/service-supply.jpg',
  '/images/service-quality.jpg',
  '/images/service-logistics.jpg',
  '/images/about-office.jpg',
  '/images/service-translation.jpg',
  '/images/service-warehouse.jpg',
];

export default function WhyUs() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section className="why-us" id="why-us">
      <div className="section__container">
        <div className="section__header">
          <span className="section__tag">WHY US</span>
          <h2 className="section__title">{t.whyUs.sectionTitle}</h2>
          <p className="section__subtitle">{t.whyUs.sectionSubtitle}</p>
        </div>

        <div className="why-us__grid">
          {t.whyUs.items.map((item, i) => {
            const Icon = iconMap[i];
            return (
              <div
                className="why-us__card why-us__card--clickable"
                key={i}
                onClick={() => navigate('/why-us')}
              >
                <div className="why-us__card-image">
                  <img src={advantageImages[i]} alt={item.title} loading="lazy" />
                  <div className="why-us__card-image-overlay" />
                </div>
                <div className="why-us__card-body">
                  <div className="why-us__card-number">0{i + 1}</div>
                  <div className="why-us__card-icon">
                    <Icon size={22} />
                  </div>
                  <h3 className="why-us__card-title">{item.title}</h3>
                  <p className="why-us__card-desc">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
