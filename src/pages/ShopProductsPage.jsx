import { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import {
  Search,
  ShoppingCart,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import styles from './ShopProductsPage.module.css';

const categoryList = [
  { slug: '', name: '全部' },
  { slug: 'electronics', name: '电子产品' },
  { slug: 'machinery', name: '机械设备' },
  { slug: 'textiles', name: '纺织服装' },
  { slug: 'home', name: '家居用品' },
  { slug: 'auto', name: '汽车配件' },
  { slug: 'building', name: '建材五金' },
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

function ShopProductsPage() {
  const { lang } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';
  const page = parseInt(searchParams.get('page') || '1', 10);

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(search);

  const limit = 12;
  const totalPages = Math.ceil(total / limit);

  const fetchProducts = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.set('category_id', category);
    if (search) params.set('search', search);
    params.set('page', page);
    params.set('limit', String(limit));
    params.set('lang', lang);

    fetch('/api/products?' + params)
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setProducts(data.products || []);
          setTotal(data.total || 0);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category, search, page, lang]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleCategoryClick = (slug) => {
    const newParams = new URLSearchParams();
    if (slug) newParams.set('category', slug);
    if (search) newParams.set('search', search);
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams();
    if (category) newParams.set('category', category);
    if (searchInput.trim()) newParams.set('search', searchInput.trim());
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handlePageChange = (newPage) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', String(newPage));
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product) => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      window.location.href = '/auth?redirect=/shop/products';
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
      <div className={styles.container}>
        {/* 面包屑 */}
        <nav className={styles.breadcrumb}>
          <Link to="/shop">商城</Link>
          <span>/</span>
          <span className={styles.current}>商品列表</span>
        </nav>

        {/* 筛选栏 */}
        <div className={styles.filterBar}>
          <div className={styles.categoryFilters}>
            {categoryList.map((cat) => (
              <button
                key={cat.slug}
                className={`${styles.filterBtn} ${category === cat.slug ? styles.filterBtnActive : ''}`}
                onClick={() => handleCategoryClick(cat.slug)}
              >
                {cat.name}
              </button>
            ))}
          </div>
          <form className={styles.searchForm} onSubmit={handleSearch}>
            <Search size={18} className={styles.searchIcon} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="搜索商品..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className={styles.searchBtn}>
              搜索
            </button>
          </form>
        </div>

        {/* 结果统计 */}
        <div className={styles.resultInfo}>
          {loading ? (
            <span>加载中...</span>
          ) : (
            <span>共找到 <strong>{total}</strong> 件商品</span>
          )}
        </div>

        {/* 商品网格 */}
        {loading ? (
          <div className={styles.loading}>加载中...</div>
        ) : products.length === 0 ? (
          <div className={styles.empty}>
            <p>没有找到相关商品</p>
            <Link to="/shop/products" className={styles.resetBtn}>查看全部商品</Link>
          </div>
        ) : (
          <div className={styles.productGrid}>
            {products.map((product) => (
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

        {/* 分页 */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              className={styles.pageBtn}
              disabled={page <= 1}
              onClick={() => handlePageChange(page - 1)}
            >
              <ChevronLeft size={16} />
              上一页
            </button>
            <div className={styles.pageNumbers}>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
                .map((p, idx, arr) => (
                  <span key={p}>
                    {idx > 0 && arr[idx - 1] < p - 1 && (
                      <span className={styles.pageDots}>...</span>
                    )}
                    <button
                      className={`${styles.pageNum} ${p === page ? styles.pageNumActive : ''}`}
                      onClick={() => handlePageChange(p)}
                    >
                      {p}
                    </button>
                  </span>
                ))}
            </div>
            <button
              className={styles.pageBtn}
              disabled={page >= totalPages}
              onClick={() => handlePageChange(page + 1)}
            >
              下一页
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ShopProductsPage;
