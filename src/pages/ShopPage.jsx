import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ShoppingCart,
  ArrowRight,
  Star,
} from 'lucide-react';
import styles from './ShopPage.module.css';

const categories = [
  { slug: 'electronics', name: '电子产品', image: '/images/shop/cat-electronics.jpg' },
  { slug: 'machinery', name: '机械设备', image: '/images/shop/cat-machinery.jpg' },
  { slug: 'textiles', name: '纺织服装', image: '/images/shop/cat-textiles.jpg' },
  { slug: 'home', name: '家居用品', image: '/images/shop/cat-home.jpg' },
  { slug: 'auto', name: '汽车配件', image: '/images/shop/cat-auto.jpg' },
  { slug: 'building', name: '建材五金', image: '/images/shop/cat-building.jpg' },
];

const productImages = {
  'd2e3f5ee-2e7d-4c5a-8dbf-40d559b64b83': '/images/shop/prod-earbuds.jpg',
  '9b58d174-d729-4faa-a4ea-0d1e7530a75f': '/images/shop/prod-smartwatch.jpg',
  'a49dbb4f-b240-4c3e-8db0-77a5147d78ed': '/images/shop/prod-usbcable.jpg',
  '18fced16-8141-4af3-a4c5-7b9b72f3ce78': '/images/shop/prod-speaker.jpg',
  '568b04e3-2bab-4f02-960f-ef894a0817e4': '/images/shop/prod-cnc.jpg',
  'ce4ac7fe-5101-4460-a2cb-c3f2ad35085d': '/images/shop/prod-laser.jpg',
  '76e30af8-cc49-4498-9f9d-ff70e5804278': '/images/shop/prod-welder.jpg',
  '9dc28682-aea8-40e4-aba3-903b7cffdee9': '/images/shop/prod-tshirt.jpg',
  'bcb7cc6b-0d85-4ba1-ab77-3a9c6627b421': '/images/shop/prod-sportswear.jpg',
  'de007c62-502e-4db3-8418-fe8652ba84b3': '/images/shop/prod-jacket.jpg',
  'ff0d7523-127b-4ee0-ba81-315b854e9f05': '/images/shop/prod-ledbulb.jpg',
  '757339c5-ce5d-4826-9c4f-8b1785d246b5': '/images/shop/prod-thermos.jpg',
  '467ac8e0-d6f6-4c92-9cdc-2b99d670707a': '/images/shop/prod-juicer.jpg',
  '28712d1c-5a4a-4ae3-ae66-896ad2e6f966': '/images/shop/prod-phoneholder.jpg',
  '09c8f8a6-2dbd-4bf1-9c91-fc0726e7677c': '/images/shop/prod-carlight.jpg',
  'd85fb261-5138-4cd6-8dd2-5e27675d5abf': '/images/shop/prod-dashcam.jpg',
  '2bd7e2cd-3962-4683-ba2c-9beaaea32618': '/images/shop/prod-ledpanel.jpg',
  'f2ab6430-ad0f-46aa-8a97-6211772bf913': '/images/shop/prod-tile.jpg',
  '61e3b094-2ddf-4659-9905-3a5dc23d9dbd': '/images/shop/prod-pipe.jpg',
};

function ShopPage() {
  const { lang } = useLanguage();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch('/api/products?featured=1&lang=' + lang)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setFeaturedProducts(data.products || []);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [lang]);

  const addToCart = (product) => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      window.location.href = '/auth?redirect=/shop';
      return;
    }
    fetch('/api/cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify({ product_id: product.id, quantity: 1 }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          alert('已添加到购物车');
        } else {
          alert(data.error || '添加失败');
        }
      })
      .catch(() => alert('网络错误'));
  };

  return (
    <div className={styles.page}>
      {/* Hero Banner */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Explore China 商城</h1>
          <p className={styles.heroSubtitle}>一站式中国制造采购平台</p>
          <Link to="/shop/products" className={styles.heroBtn}>
            浏览全部商品
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* 分类导航 */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>商品分类</h2>
          <p className={styles.sectionDesc}>覆盖六大核心行业，满足各类采购需求</p>
          <div className={styles.categoryGrid}>
            {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/shop/products?category=${cat.slug}`}
                  className={styles.categoryCard}
                >
                  <div className={styles.categoryImage}>
                    <img src={cat.image} alt={cat.name} />
                  </div>
                  <span className={styles.categoryName}>{cat.name}</span>
                  <ArrowRight size={16} className={styles.categoryArrow} />
                </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 精选推荐 */}
      <section className={styles.featuredSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>
              <Star size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
              FEATURED
            </span>
            <h2 className={styles.sectionTitle}>精选推荐</h2>
            <p className={styles.sectionDesc}>平台精选优质商品，品质保障，全球发货</p>
          </div>

          {loading ? (
            <div className={styles.loading}>加载中...</div>
          ) : featuredProducts.length === 0 ? (
            <div className={styles.empty}>暂无精选商品</div>
          ) : (
            <div className={styles.productGrid}>
              {featuredProducts.map((product) => (
                <div key={product.id} className={styles.productCard}>
                  <Link to={`/shop/product/${product.id}`} className={styles.productImage}>
                    <img src={productImages[product.id] || '/images/shop/prod-earbuds.jpg'} alt={product.name} />
                  </Link>
                  <div className={styles.productInfo}>
                    <Link to={`/shop/product/${product.id}`} className={styles.productName}>
                      {product.name}
                    </Link>
                    <div className={styles.priceRow}>
                      <span className={styles.price}>
                        ¥{Number(product.price).toFixed(2)}
                      </span>
                      {product.original_price > 0 && (
                        <span className={styles.originalPrice}>
                          ¥{Number(product.original_price).toFixed(2)}
                        </span>
                      )}
                    </div>
                    <button
                      className={styles.cartBtn}
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart size={16} />
                      加入购物车
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className={styles.viewAll}>
            <Link to="/shop/products" className={styles.viewAllBtn}>
              查看全部商品
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ShopPage;
