import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle,
  Truck,
  XCircle,
  Loader2,
  ShoppingBag,
} from 'lucide-react';
import styles from './ShopOrdersPage.module.css';

const statusTabs = [
  { value: '', label: '全部' },
  { value: 'pending', label: '待确认' },
  { value: 'processing', label: '处理中' },
  { value: 'shipped', label: '已发货' },
  { value: 'completed', label: '已完成' },
  { value: 'cancelled', label: '已取消' },
];

const statusConfig = {
  pending: { label: '待确认', color: '#d97706', icon: Clock },
  confirmed: { label: '已确认', color: '#0891b2', icon: CheckCircle },
  processing: { label: '处理中', color: '#2563eb', icon: Loader2 },
  shipped: { label: '已发货', color: '#7c3aed', icon: Truck },
  completed: { label: '已完成', color: '#16a34a', icon: CheckCircle },
  cancelled: { label: '已取消', color: '#dc2626', icon: XCircle },
};

function ShopOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [activeStatus, setActiveStatus] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [page, setPage] = useState(1);
  const limit = 10;

  const fetchOrders = useCallback(() => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const params = new URLSearchParams();
    if (activeStatus) params.set('status', activeStatus);
    params.set('page', String(page));
    params.set('limit', String(limit));

    fetch('/api/orders?' + params, {
      headers: { Authorization: 'Bearer ' + token },
    })
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setOrders(data.orders || []);
          setTotal(data.total || 0);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [activeStatus, page]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleTabClick = (status) => {
    setActiveStatus(status);
    setPage(1);
    setExpandedId(null);
  };

  const toggleExpand = (orderId) => {
    setExpandedId((prev) => (prev === orderId ? null : orderId));
  };

  const isLoggedIn = !!localStorage.getItem('userToken');

  if (!isLoggedIn) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <div className={styles.emptyState}>
            <ShoppingBag size={64} />
            <h2>请先登录</h2>
            <p>登录后即可查看订单</p>
            <Link to="/auth?redirect=/shop/orders" className={styles.emptyBtn}>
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
        <h1 className={styles.pageTitle}>我的订单</h1>

        {/* 状态筛选 */}
        <div className={styles.statusTabs}>
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              className={`${styles.statusTab} ${activeStatus === tab.value ? styles.statusTabActive : ''}`}
              onClick={() => handleTabClick(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 订单列表 */}
        {loading ? (
          <div className={styles.loading}>加载中...</div>
        ) : orders.length === 0 ? (
          <div className={styles.emptyState}>
            <Package size={64} />
            <h2>暂无订单</h2>
            <p>去商城逛逛，发现心仪的商品</p>
            <Link to="/shop/products" className={styles.emptyBtn}>
              去购物
            </Link>
          </div>
        ) : (
          <div className={styles.orderList}>
            {orders.map((order) => {
              const config = statusConfig[order.status] || statusConfig.pending;
              const StatusIcon = config.icon;
              const isExpanded = expandedId === order.id;

              return (
                <div key={order.id} className={styles.orderCard}>
                  {/* 订单头部 */}
                  <div
                    className={styles.orderHeader}
                    onClick={() => toggleExpand(order.id)}
                  >
                    <div className={styles.orderMeta}>
                      <span className={styles.orderNo}>订单号：{order.order_no}</span>
                      <span className={styles.orderDate}>
                        {new Date(order.created_at).toLocaleDateString('zh-CN')}
                      </span>
                    </div>
                    <div className={styles.orderRight}>
                      <span
                        className={styles.statusBadge}
                        style={{ background: config.color + '15', color: config.color }}
                      >
                        <StatusIcon size={14} />
                        {config.label}
                      </span>
                      <span className={styles.orderAmount}>
                        ¥{Number(order.total_amount).toFixed(2)}
                      </span>
                      {isExpanded ? (
                        <ChevronUp size={18} className={styles.expandIcon} />
                      ) : (
                        <ChevronDown size={18} className={styles.expandIcon} />
                      )}
                    </div>
                  </div>

                  {/* 展开详情 */}
                  {isExpanded && (
                    <div className={styles.orderDetail}>
                      <div className={styles.orderItems}>
                        {order.items && order.items.map((item, idx) => (
                          <div key={idx} className={styles.orderItem}>
                            <div className={styles.orderItemImage}>
                              {item.image ? (
                                <img src={item.image} alt={item.name} />
                              ) : (
                                <div className={styles.itemPlaceholder}>
                                  {(item.name || '?')[0]}
                                </div>
                              )}
                            </div>
                            <div className={styles.orderItemInfo}>
                              <span className={styles.orderItemName}>{item.name}</span>
                              <span className={styles.orderItemSpec}>
                                ¥{Number(item.price).toFixed(2)} x {item.quantity}
                              </span>
                            </div>
                            <span className={styles.orderItemSubtotal}>
                              ¥{Number(item.subtotal).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className={styles.orderFooter}>
                        <div className={styles.orderSummary}>
                          <span>共 {order.items?.length || 0} 件商品</span>
                          <span>
                            总计：<strong>¥{Number(order.total_amount).toFixed(2)}</strong>
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* 分页 */}
        {total > limit && (
          <div className={styles.pagination}>
            <button
              className={styles.pageBtn}
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              上一页
            </button>
            <span className={styles.pageInfo}>
              第 {page} / {Math.ceil(total / limit)} 页
            </span>
            <button
              className={styles.pageBtn}
              disabled={page >= Math.ceil(total / limit)}
              onClick={() => setPage(page + 1)}
            >
              下一页
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ShopOrdersPage;
