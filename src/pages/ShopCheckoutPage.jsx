import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CreditCard,
  Building2,
  Smartphone,
  Truck,
  FileText,
  ArrowRight,
  ShoppingCart,
} from 'lucide-react';
import styles from './ShopCheckoutPage.module.css';

const paymentMethods = [
  { value: 'bank_transfer', label: '银行转账', icon: Building2 },
  { value: 'alipay', label: '支付宝', icon: Smartphone },
  { value: 'wechat', label: '微信支付', icon: Smartphone },
  { value: 'cod', label: '货到付款', icon: Truck },
];

function ShopCheckoutPage() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [address, setAddress] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    postal_code: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      navigate('/auth?redirect=/shop/checkout');
      return;
    }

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
  }, [navigate]);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleAddressChange = (field, value) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    // Validate address
    if (!address.name || !address.phone || !address.address || !address.city || !address.country) {
      alert('请填写完整的收货地址信息');
      return;
    }

    if (cartItems.length === 0) {
      alert('购物车为空');
      return;
    }

    setSubmitting(true);
    const token = localStorage.getItem('userToken');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + token,
        },
        body: JSON.stringify({
          items: cartItems.map((i) => ({
            product_id: i.product_id,
            quantity: i.quantity,
          })),
          shipping_address: address,
          payment_method: paymentMethod,
          notes,
        }),
      });

      const data = await res.json();

      if (data.success) {
        navigate('/shop/orders');
      } else {
        alert(data.error || '提交订单失败');
      }
    } catch {
      alert('网络错误，请稍后重试');
    } finally {
      setSubmitting(false);
    }
  };

  if (!localStorage.getItem('userToken')) {
    return null;
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>订单结算</h1>

        {loading ? (
          <div className={styles.loading}>加载中...</div>
        ) : cartItems.length === 0 ? (
          <div className={styles.emptyState}>
            <ShoppingCart size={64} />
            <h2>购物车为空</h2>
            <p>请先添加商品到购物车</p>
            <Link to="/shop/products" className={styles.emptyBtn}>
              去购物
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className={styles.layout}>
            {/* 左侧：收货地址 + 支付方式 + 备注 */}
            <div className={styles.left}>
              {/* 收货地址 */}
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>
                  <CreditCard size={18} />
                  收货地址
                </h2>
                <div className={styles.formGrid}>
                  <div className={styles.formGroup}>
                    <label>收货人姓名 *</label>
                    <input
                      type="text"
                      placeholder="请输入姓名"
                      value={address.name}
                      onChange={(e) => handleAddressChange('name', e.target.value)}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>联系电话 *</label>
                    <input
                      type="tel"
                      placeholder="请输入电话号码"
                      value={address.phone}
                      onChange={(e) => handleAddressChange('phone', e.target.value)}
                    />
                  </div>
                  <div className={styles.formGroupFull}>
                    <label>详细地址 *</label>
                    <input
                      type="text"
                      placeholder="请输入详细地址"
                      value={address.address}
                      onChange={(e) => handleAddressChange('address', e.target.value)}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>城市 *</label>
                    <input
                      type="text"
                      placeholder="请输入城市"
                      value={address.city}
                      onChange={(e) => handleAddressChange('city', e.target.value)}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>国家 *</label>
                    <input
                      type="text"
                      placeholder="请输入国家"
                      value={address.country}
                      onChange={(e) => handleAddressChange('country', e.target.value)}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>邮政编码</label>
                    <input
                      type="text"
                      placeholder="请输入邮编"
                      value={address.postal_code}
                      onChange={(e) => handleAddressChange('postal_code', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* 支付方式 */}
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>
                  <CreditCard size={18} />
                  支付方式
                </h2>
                <div className={styles.paymentGrid}>
                  {paymentMethods.map((pm) => {
                    const Icon = pm.icon;
                    return (
                      <label
                        key={pm.value}
                        className={`${styles.paymentOption} ${paymentMethod === pm.value ? styles.paymentOptionActive : ''}`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={pm.value}
                          checked={paymentMethod === pm.value}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                        />
                        <Icon size={20} />
                        <span>{pm.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 备注 */}
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>
                  <FileText size={18} />
                  订单备注
                </h2>
                <textarea
                  className={styles.notes}
                  placeholder="如有特殊要求，请在此处备注..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                />
              </div>
            </div>

            {/* 右侧：订单摘要 */}
            <div className={styles.right}>
              <div className={styles.summaryCard}>
                <h2 className={styles.cardTitle}>订单摘要</h2>
                <div className={styles.summaryList}>
                  {cartItems.map((item) => (
                    <div key={item.cart_id} className={styles.summaryItem}>
                      <div className={styles.summaryItemImage}>
                        {item.image ? (
                          <img src={item.image} alt={item.name} />
                        ) : (
                          <div className={styles.summaryPlaceholder}>
                            {(item.name || '?')[0]}
                          </div>
                        )}
                      </div>
                      <div className={styles.summaryItemInfo}>
                        <span className={styles.summaryItemName}>{item.name}</span>
                        <span className={styles.summaryItemQty}>x{item.quantity}</span>
                      </div>
                      <span className={styles.summaryItemPrice}>
                        ¥{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className={styles.summaryDivider} />
                <div className={styles.summaryTotal}>
                  <span>总计</span>
                  <span className={styles.totalPrice}>¥{totalAmount.toFixed(2)}</span>
                </div>
                <button
                  className={styles.submitBtn}
                  onClick={handleSubmit}
                  disabled={submitting}
                >
                  {submitting ? '提交中...' : '提交订单'}
                  {!submitting && <ArrowRight size={16} />}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ShopCheckoutPage;
