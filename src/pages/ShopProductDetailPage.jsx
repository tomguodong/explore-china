import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ShoppingCart,
  Minus,
  Plus,
  Package,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import styles from './ShopProductDetailPage.module.css';

const categoryNames = {
  electronics: '电子产品',
  machinery: '机械设备',
  textiles: '纺织服装',
  home: '家居用品',
  auto: '汽车配件',
  building: '建材五金',
};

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

function ShopProductDetailPage() {
  const { id } = useParams();
  const { lang } = useLanguage();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [cartMsg, setCartMsg] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch('/api/products/' + id + '?lang=' + lang)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setProduct(data.product);
          setQuantity(data.product?.min_order || 1);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id, lang]);

  const handleQuantityChange = (delta) => {
    if (!product) return;
    const newQty = quantity + delta;
    if (newQty < (product.min_order || 1)) return;
    if (newQty > product.stock) return;
    setQuantity(newQty);
  };

  const addToCart = () => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      window.location.href = '/auth?redirect=/shop/product/' + id;
      return;
    }
    fetch('/api/cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify({ product_id: product.id, quantity }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setCartMsg('success');
          setTimeout(() => setCartMsg(''), 3000);
        } else {
          setCartMsg('error');
          alert(data.error || '添加失败');
        }
      })
      .catch(() => {
        setCartMsg('error');
        alert('网络错误');
      });
  };

  const buyNow = () => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      window.location.href = '/auth?redirect=/shop/product/' + id;
      return;
    }
    // Add to cart first, then redirect to checkout
    fetch('/api/cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify({ product_id: product.id, quantity }),
    })
      .then((r) => r.json())
      .then(() => {
        window.location.href = '/shop/checkout';
      })
      .catch(() => alert('网络错误'));
  };

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.loading}>加载中...</div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.notFound}>
            <Package size={48} />
            <h2>商品不存在</h2>
            <Link to="/shop/products" className={styles.backBtn}>返回商品列表</Link>
          </div>
        </div>
      </div>
    );
  }

  const catSlug = product.category_id || '';
  const catName = categoryNames[catSlug] || '商品分类';

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* 面包屑 */}
        <nav className={styles.breadcrumb}>
          <Link to="/shop">商城</Link>
          <ChevronRight size={14} />
          <Link to="/shop/products">商品列表</Link>
          <ChevronRight size={14} />
          <span className={styles.current}>{product.name}</span>
        </nav>

        {/* 商品主体 */}
        <div className={styles.main}>
          {/* 左侧图片 */}
          <div className={styles.imageSection}>
            <div className={styles.mainImage}>
              <img src={productImages[product.id] || '/images/shop/prod-earbuds.jpg'} alt={product.name} />
            </div>
          </div>

          {/* 右侧信息 */}
          <div className={styles.infoSection}>
            <h1 className={styles.productName}>{product.name}</h1>

            <div className={styles.priceBlock}>
              <span className={styles.price}>
                ¥{Number(product.price).toFixed(2)}
              </span>
              {product.original_price > 0 && (
                <span className={styles.originalPrice}>
                  ¥{Number(product.original_price).toFixed(2)}
                </span>
              )}
              {product.original_price > 0 && product.price > 0 && (
                <span className={styles.discount}>
                  省 ¥{(product.original_price - product.price).toFixed(2)}
                </span>
              )}
            </div>

            <div className={styles.metaList}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>库存状态</span>
                <span className={`${styles.metaValue} ${product.stock > 0 ? styles.inStock : styles.outOfStock}`}>
                  {product.stock > 0 ? '有货' : '缺货'}
                </span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>起订量</span>
                <span className={styles.metaValue}>{product.min_order || 1} {product.unit || '件'}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>计量单位</span>
                <span className={styles.metaValue}>{product.unit || '件'}</span>
              </div>
            </div>

            {/* 数量选择 */}
            <div className={styles.quantityRow}>
              <span className={styles.quantityLabel}>数量</span>
              <div className={styles.quantitySelector}>
                <button
                  className={styles.qtyBtn}
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= (product.min_order || 1)}
                >
                  <Minus size={16} />
                </button>
                <input
                  type="number"
                  className={styles.qtyInput}
                  value={quantity}
                  onChange={(e) => {
                    const v = parseInt(e.target.value) || (product.min_order || 1);
                    setQuantity(Math.max(product.min_order || 1, Math.min(v, product.stock)));
                  }}
                  min={product.min_order || 1}
                  max={product.stock}
                />
                <button
                  className={styles.qtyBtn}
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stock}
                >
                  <Plus size={16} />
                </button>
              </div>
              <span className={styles.stockHint}>
                库存 {product.stock} {product.unit || '件'}
              </span>
            </div>

            {/* 金额预览 */}
            <div className={styles.totalPreview}>
              <span className={styles.totalLabel}>小计</span>
              <span className={styles.totalPrice}>¥{(Number(product.price) * quantity).toFixed(2)}</span>
              <span className={styles.totalDetail}>{quantity} 件 × ¥{Number(product.price).toFixed(2)}</span>
            </div>

            {/* 操作按钮 */}
            <div className={styles.actionBtns}>
              <button
                className={styles.cartBtn}
                onClick={addToCart}
                disabled={product.stock <= 0}
              >
                <ShoppingCart size={18} />
                加入购物车
              </button>
              <button
                className={styles.buyBtn}
                onClick={buyNow}
                disabled={product.stock <= 0}
              >
                立即购买
              </button>
            </div>

            {cartMsg === 'success' && (
              <div className={styles.cartSuccess}>
                <CheckCircle size={16} />
                已添加到购物车
              </div>
            )}

            {/* 服务保障 */}
            <div className={styles.guarantees}>
              <div className={styles.guaranteeItem}>
                <ShieldCheck size={18} />
                <span>品质保障</span>
              </div>
              <div className={styles.guaranteeItem}>
                <Truck size={18} />
                <span>全球发货</span>
              </div>
              <div className={styles.guaranteeItem}>
                <AlertCircle size={18} />
                <span>15天退换</span>
              </div>
            </div>
          </div>
        </div>

        {/* 商品描述 */}
        <div className={styles.descriptionSection}>
          <h2 className={styles.sectionTitle}>商品详情</h2>
          <div className={styles.descriptionContent}>
            {product.description ? (
              <p>{product.description}</p>
            ) : (
              <p className={styles.noDesc}>暂无详细描述</p>
            )}
          </div>
        </div>

        {/* 商品属性 */}
        <div className={styles.attributesSection}>
          <h2 className={styles.sectionTitle}>商品属性</h2>
          <div className={styles.attributesGrid}>
            <div className={styles.attrItem}>
              <span className={styles.attrLabel}>商品编号</span>
              <span className={styles.attrValue}>{product.id.substring(0, 8).toUpperCase()}</span>
            </div>
            <div className={styles.attrItem}>
              <span className={styles.attrLabel}>商品分类</span>
              <span className={styles.attrValue}>{catName}</span>
            </div>
            <div className={styles.attrItem}>
              <span className={styles.attrLabel}>商品价格</span>
              <span className={styles.attrValue}>¥{Number(product.price).toFixed(2)} / {product.unit || '件'}</span>
            </div>
            <div className={styles.attrItem}>
              <span className={styles.attrLabel}>起订数量</span>
              <span className={styles.attrValue}>{product.min_order || 1} {product.unit || '件'}</span>
            </div>
            <div className={styles.attrItem}>
              <span className={styles.attrLabel}>库存数量</span>
              <span className={styles.attrValue}>{product.stock} {product.unit || '件'}</span>
            </div>
            <div className={styles.attrItem}>
              <span className={styles.attrLabel}>计量单位</span>
              <span className={styles.attrValue}>{product.unit || '件'}</span>
            </div>
            {product.original_price > 0 && (
              <div className={styles.attrItem}>
                <span className={styles.attrLabel}>原价</span>
                <span className={styles.attrValue}>¥{Number(product.original_price).toFixed(2)}</span>
              </div>
            )}
            <div className={styles.attrItem}>
              <span className={styles.attrLabel}>发货方式</span>
              <span className={styles.attrValue}>全国包邮 / 国际物流</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShopProductDetailPage;
