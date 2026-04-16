import { useLanguage } from '../i18n/LanguageContext';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';

const categoryImages = [
  '/images/category-electronics.jpg',
  '/images/category-machinery.jpg',
  '/images/category-textiles.jpg',
  '/images/category-home.jpg',
  '/images/category-auto.jpg',
  '/images/category-building.jpg',
];

export default function Products() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section className="products" id="products">
      <div className="section__container">
        <div className="section__header">
          <span className="section__tag">PRODUCTS</span>
          <h2 className="section__title">{t.products.sectionTitle}</h2>
          <p className="section__subtitle">{t.products.sectionSubtitle}</p>
        </div>

        <div className="products__grid">
          {t.products.categories.map((cat, i) => (
            <div
              className="products__card"
              key={i}
              onClick={() => navigate(`/product/${i}`)}
            >
              <div className="products__card-image">
                <img
                  src={categoryImages[i] || cat.image}
                  alt={cat.name}
                  loading="lazy"
                />
                <div className="products__card-overlay">
                  <span className="products__card-count">{cat.count}</span>
                </div>
              </div>
              <div className="products__card-content">
                <h3 className="products__card-name">{cat.name}</h3>
                <p className="products__card-desc">{cat.desc}</p>
                {cat.hotProducts && cat.hotProducts.length > 0 && (
                  <div className="products__card-hot">
                    <Flame size={14} className="products__card-hot-icon" />
                    <span className="products__card-hot-label">
                      {t.page?.hotProducts || '热销产品'}
                    </span>
                  </div>
                )}
                {cat.hotProducts && cat.hotProducts.length > 0 && (
                  <div className="products__card-tags">
                    {cat.hotProducts.slice(0, 3).map((p, j) => (
                      <span className="products__card-tag" key={j}>{p.name}</span>
                    ))}
                  </div>
                )}
              </div>
              <ArrowRight className="products__card-arrow" size={18} />
            </div>
          ))}
        </div>

        <div className="products__action">
          <Link to="/shop/products" className="btn btn--primary btn--large">
            <ArrowRight size={18} />
            {t.page?.viewAll || t.products.viewAll || '查看全部产品'}
          </Link>
        </div>
      </div>
    </section>
  );
}
