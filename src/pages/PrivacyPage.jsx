import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export default function PrivacyPage() {
  const { t, language } = useLanguage();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '60px 24px 100px', color: 'var(--color-text)' }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, color: 'var(--color-text-heading)' }}>
        {language === 'zh' ? '隐私政策' : 'Privacy Policy'}
      </h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 40 }}>
        {language === 'zh' ? '最后更新日期：2026年4月16日' : 'Last updated: April 16, 2026'}
      </p>

      {language === 'zh' ? (
        <>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>1. 信息收集</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>我们收集您在注册账户、下单购物、联系客服等过程中主动提供的信息，包括但不限于：姓名、电子邮箱、电话号码、收货地址、公司名称等。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>2. 信息使用</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>我们使用收集的信息用于：处理订单、提供客户服务、发送订单状态通知、改善产品和服务体验、遵守法律法规要求。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>3. 信息保护</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>我们采取合理的技术和管理措施保护您的个人信息安全，包括数据加密存储、访问权限控制、定期安全审计等。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>4. 信息共享</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>未经您的同意，我们不会将您的个人信息出售或分享给第三方，以下情况除外：为完成订单所需的物流合作伙伴、遵守法律法规、保护公共利益。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>5. Cookie 使用</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>我们使用 Cookie 和类似技术来改善您的浏览体验、分析网站流量、个性化内容推荐。您可以通过浏览器设置管理 Cookie 偏好。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>6. 您的权利</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>您有权：访问和查看您的个人信息、更正不准确的信息、删除您的账户、撤回数据使用同意、对数据处理提出异议。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>7. 联系我们</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>如有任何隐私相关问题，请通过以下方式联系我们：</p>
          <p style={{ lineHeight: 1.8 }}>邮箱：gwt1502@163.com<br />电话：+86 139 2365 8327<br />地址：中国广东省深圳市龙岗区平安大道1号2栋10楼</p>
        </>
      ) : (
        <>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>1. Information Collection</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>We collect information you provide when registering, placing orders, or contacting us, including but not limited to: name, email, phone number, shipping address, company name.</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>2. Information Use</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>We use collected information to: process orders, provide customer service, send order notifications, improve products and services, comply with legal requirements.</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>3. Data Protection</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>We implement reasonable technical and organizational measures to protect your personal data, including encrypted storage, access controls, and regular security audits.</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>4. Information Sharing</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>We do not sell or share your personal information with third parties without your consent, except as required to fulfill orders, comply with laws, or protect public interests.</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>5. Your Rights</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>You have the right to: access your personal data, correct inaccurate information, delete your account, withdraw consent, and object to data processing.</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>6. Contact Us</h2>
          <p style={{ lineHeight: 1.8 }}>Email: gwt1502@163.com<br />Phone: +86 139 2365 8327<br />Address: Building 2, Floor 10, No.1 Ping'an Avenue, Longgang District, Shenzhen, Guangdong, China</p>
        </>
      )}
    </div>
  );
}
