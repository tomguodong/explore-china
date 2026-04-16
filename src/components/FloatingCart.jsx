import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

export default function FloatingCart() {
  const location = useLocation();
  const [count, setCount] = useState(0);

  const isShopPage = location.pathname.startsWith('/shop') &&
                      location.pathname !== '/shop/cart' &&
                      location.pathname !== '/shop/checkout';

  useEffect(() => {
    if (!isShopPage) return;
    const token = localStorage.getItem('userToken');
    if (!token) { setCount(0); return; }
    fetch('/api/cart', {
      headers: { Authorization: 'Bearer ' + token }
    })
      .then(r => r.json())
      .then(data => {
        if (data.success && data.items) {
          setCount(data.items.reduce((sum, item) => sum + item.quantity, 0));
        }
      })
      .catch(() => {});
  }, [isShopPage, location.pathname]);

  if (!isShopPage || count === 0) return null;

  return (
    <Link to="/shop/cart" className="floating-cart">
      <ShoppingCart size={24} />
      {count > 0 && <span className="floating-cart__badge">{count > 99 ? '99+' : count}</span>}
    </Link>
  );
}
