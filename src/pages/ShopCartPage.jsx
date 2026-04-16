import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  Trash2,
  Minus,
  Plus,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';
import styles from './ShopCartPage.module.css';

function ShopCartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = () => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    fetch('/api/cart', {
      headers: { Authorization: 'Bearer ' + token },
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setCartItems(data.items || []);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = (cartId, newQty) => {
    if (newQty < 1) return;
    const token = localStorage.getItem('userToken');
    fetch('/api/cart/' + cartId, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify({ quantity: newQty }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.success) fetchCart();
        else alert(data.error || '更新失败');
      })
      .catch(() => alert('网络错误'));
  };

  const removeItem = (cartId) => {
    if (!window.confirm('确定要删除该商品吗？')) return;
    const token = localStorage.getItem('userToken');
    fetch('/api/cart/' + cartId, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer ' + token },
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.success) fetchCart();
        else alert(data.error || '删除失败');
      })
      .catch(() => alert('网络错误'));
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const isLoggedIn = !!localStorage.getItem('userToken');

  if (!isLoggedIn) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.emptyState}>
            <ShoppingCart size={64} />
            <h2>请先登录</h2>
            <p>登录后即可查看购物车</p>
            <Link to="/auth?redirect=/shop/cart" className={styles.emptyBtn}>
              去登录
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>我的购物车</h1>

        {loading ? (
          <div className={styles.loading}>加载中...</div>
        ) : cartItems.length === 0 ? (
          <div className={styles.emptyState}>
            <ShoppingBag size={64} />
            <h2>购物车是空的</h2>
            <p>去逛逛，发现心仪的商品吧</p>
            <Link to="/shop/products" className={styles.emptyBtn}>
              去逛逛
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <>
            {/* 购物车列表 */}
            <div className={styles.cartList}>
              {/* 表头 */}
              <div className={styles.cartHeader}>
                <span className={styles.colProduct}>商品信息</span>
                <span className={styles.colPrice}>单价</span>
                <span className={styles.colQuantity}>数量</span>
                <span className={styles.colSubtotal}>小计</span>
                <span className={styles.colAction}>操作</span>
              </div>

              {/* 商品行 */}
              {cartItems.map((item) => (
                <div key={item.cart_id} className={styles.cartRow}>
                  <div className={styles.colProduct}>
                    <Link to={`/shop/product/${item.product_id}`} className={styles.itemImage}>
                      {item.image ? (
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <div className={styles.itemPlaceholder}>
                          {(item.name || '?')[0]}
                        </div>
                      )}
                    </Link>
                    <Link to={`/shop/product/${item.product_id}`} className={styles.itemName}>
                      {item.name}
                    </Link>
                  </div>
                  <div className={styles.colPrice}>
                    <span className={styles.price}>¥{Number(item.price).toFixed(2)}</span>
                  </div>
                  <div className={styles.colQuantity}>
                    <div className={styles.quantitySelector}>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.cart_id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className={styles.qtyValue}>{item.quantity}</span>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.cart_id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className={styles.colSubtotal}>
                    <span className={styles.subtotal}>
                      ¥{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                  <div className={styles.colAction}>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => removeItem(item.cart_id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 结算栏 */}
            <div className={styles.checkoutBar}>
              <div className={styles.checkoutInfo}>
                <span className={styles.checkoutCount}>
                  共 <strong>{cartItems.length}</strong> 件商品
                </span>
                <span className={styles.checkoutTotal}>
                  合计：<strong className={styles.totalPrice}>¥{totalAmount.toFixed(2)}</strong>
                </span>
              </div>
              <Link to="/shop/checkout" className={styles.checkoutBtn}>
                去结算
                <ArrowRight size={16} />
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default ShopCartPage;
