import { useParams, Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import {
  Flame,
  ArrowRight,
  Cpu,
  Cog,
  Shirt,
  Sofa,
  Car,
  HardHat,
  Smartphone,
  Monitor,
  Headphones,
  Watch,
  Gamepad2,
  Keyboard,
  Wrench,
  Drill,
  Scissors,
  Lightbulb,
  Armchair,
  CookingPot,
  Gauge,
  Hammer,
  PaintBucket,
  BrickWall,
  Layers,
  Package,
  TrendingUp,
  Star,
  BadgeCheck,
  ShieldCheck,
  Truck,
  Clock,
  Globe,
} from 'lucide-react'

const categoryImages = [
  '/images/category-electronics.jpg',
  '/images/category-machinery.jpg',
  '/images/category-textiles.jpg',
  '/images/category-home.jpg',
  '/images/category-auto.jpg',
  '/images/category-building.jpg',
]

const subcategoryIcons = {
  0: [Smartphone, Lightbulb, Headphones, Monitor],      // Electronics: phone accessories, smart home, consumer electronics, computer peripherals
  1: [Cog, Wrench, Drill, Gauge],                         // Machinery: industrial, agricultural, construction, packaging
  2: [Shirt, Scissors, Layers, TrendingUp],               // Textiles: clothing, fabrics, home textiles, fashion accessories
  3: [Sofa, Armchair, CookingPot, Lightbulb],                // Home: furniture, kitchen, decor, lighting
  4: [Car, Gauge, Cog, ShieldCheck],                      // Auto: parts, accessories, tools, maintenance
  5: [HardHat, Hammer, BrickWall, PaintBucket],           // Building: materials, hardware, tools, decoration
}

const categoryIconList = [Cpu, Cog, Shirt, Sofa, Car, HardHat]

function ProductDetailPage() {
  const { id } = useParams()
  const { t } = useLanguage()
  const index = parseInt(id, 10)

  const product = t.productDetail?.[index]
  const category = t.products?.categories?.[index]

  if (!product) {
    return (
      <div className="detail-page">
        <div className="section__container" style={{ textAlign: 'center', padding: '120px 0' }}>
          <h2 className="detail-hero__title">Product category not found</h2>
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
          <img
            src={categoryImages[index] || category?.image}
            alt={product.title}
          />
          <div className="detail-hero__bg-overlay" />
        </div>
        <div className="section__container">
          <nav className="detail-hero__breadcrumb">
            <Link to="/">{t.nav?.home || 'Home'}</Link>
            <span>/</span>
            <Link to="/#products">{t.nav?.products || 'Products'}</Link>
            <span>/</span>
            <span className="current">{product.title}</span>
          </nav>
          <h1 className="detail-hero__title">{product.title}</h1>
          <p className="detail-hero__subtitle">{product.subtitle}</p>
          {category?.count && (
            <span className="detail-hero__badge">{category.count} {t.page?.products || 'products'}</span>
          )}
        </div>
      </section>

      {/* Category Description */}
      <section className="detail-section">
        <div className="section__container">
          <h2 className="detail-section__title">{product.title}</h2>
          <p className="detail-section__desc">{product.description}</p>

          {/* Subcategories Grid */}
          <div className="detail-subcategory">
            {product.subcategories.map((sub, i) => {
              const SubIcon = subcategoryIcons[index]?.[i]
              return (
                <div className="detail-subcategory__card" key={i}>
                  <div className="detail-subcategory__icon">
                    {SubIcon && <SubIcon size={22} />}
                  </div>
                  <h3 className="detail-subcategory__name">{sub.name}</h3>
                  <p className="detail-subcategory__desc">{sub.desc}</p>
                  <span className="detail-subcategory__count">{sub.count}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Category Advantages */}
      <section className="detail-section detail-section--alt">
        <div className="section__container">
          <div className="detail-category-advantages">
            <div className="detail-category-advantage">
              <ShieldCheck size={24} />
              <div>
                <strong>{t.page?.qualityAssured || '品质保障'}</strong>
                <span>{t.page?.qualityAssuredDesc || '全流程质检，ISO认证'}</span>
              </div>
            </div>
            <div className="detail-category-advantage">
              <Truck size={24} />
              <div>
                <strong>{t.page?.globalShipping || '全球发货'}</strong>
                <span>{t.page?.globalShippingDesc || '海陆空多式联运'}</span>
              </div>
            </div>
            <div className="detail-category-advantage">
              <Clock size={24} />
              <div>
                <strong>{t.page?.fastDelivery || '快速交货'}</strong>
                <span>{t.page?.fastDeliveryDesc || '15-30天快速交付'}</span>
              </div>
            </div>
            <div className="detail-category-advantage">
              <Globe size={24} />
              <div>
                <strong>{t.page?.exportExperience || '出口经验'}</strong>
                <span>{t.page?.exportExperienceDesc || '80+国家出口经验'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hot Products Section */}
      {category?.hotProducts && category.hotProducts.length > 0 && (
        <section className="detail-section detail-section--alt">
          <div className="section__container">
            <div className="section__header">
              <span className="section__tag">
                <Flame size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                HOT PRODUCTS
              </span>
              <h2 className="section__title">{t.page?.hotProducts || '热销产品'}</h2>
              <p className="section__subtitle">
                {t.page?.hotProductsDesc || '精选平台热销爆款，品质保障，全球发货'}
              </p>
            </div>
            <div className="detail-hot-products">
              {category.hotProducts.map((item, i) => (
                <div className="detail-hot-product" key={i}>
                  <div className="detail-hot-product__number">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="detail-hot-product__content">
                    <h3 className="detail-hot-product__name">{item.name}</h3>
                    <p className="detail-hot-product__desc">{item.desc}</p>
                  </div>
                  <div className="detail-hot-product__badge">
                    <Flame size={14} />
                    <span>HOT</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Categories */}
      <section className="detail-section">
        <div className="section__container">
          <div className="section__header">
            <span className="section__tag">{t.page?.relatedProducts || 'Related Products'}</span>
            <h2 className="section__title">{t.page?.relatedProducts || 'Related Products'}</h2>
          </div>
          <div className="detail-related">
            {t.productDetail?.map((p, i) => {
              const CatIcon = categoryIconList[i] || Package
              return (
                <Link
                  key={i}
                  to={`/product/${i}`}
                  className={`detail-related__link${i === index ? ' detail-related__link--active' : ''}`}
                >
                  <CatIcon size={18} />
                  {p.title}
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
                {t.page?.sendInquiry || 'Send Inquiry'}
              </Link>
              <Link to="/#products" className="btn btn--outline-white btn--large">
                {t.page?.viewAll || 'View All Products'}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductDetailPage
