import { useEffect } from 'react'
import { useLocation, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import ProductDetailPage from './pages/ProductDetailPage'
import WhyUsPage from './pages/WhyUsPage'
import ShopPage from './pages/ShopPage'
import ShopProductsPage from './pages/ShopProductsPage'
import ShopProductDetailPage from './pages/ShopProductDetailPage'
import ShopCartPage from './pages/ShopCartPage'
import ShopCheckoutPage from './pages/ShopCheckoutPage'
import ShopOrdersPage from './pages/ShopOrdersPage'
import AuthPage from './pages/AuthPage'
import FloatingCart from './components/FloatingCart'
import AccountPage from './pages/AccountPage'
import PrivacyPage from './pages/PrivacyPage'
import TermsPage from './pages/TermsPage'

function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo(0, 0)
      }
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <>
      <ScrollToHash />
      <Navbar />
      <FloatingCart />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/service/:id" element={<ServiceDetailPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/why-us" element={<WhyUsPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/shop/products" element={<ShopProductsPage />} />
        <Route path="/shop/product/:id" element={<ShopProductDetailPage />} />
        <Route path="/shop/cart" element={<ShopCartPage />} />
        <Route path="/shop/checkout" element={<ShopCheckoutPage />} />
        <Route path="/shop/orders" element={<ShopOrdersPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
