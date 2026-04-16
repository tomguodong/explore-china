import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

export default function TermsPage() {
  const { language } = useLanguage();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '60px 24px 100px', color: 'var(--color-text)' }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8, color: 'var(--color-text-heading)' }}>
        {language === 'zh' ? '服务条款' : 'Terms of Service'}
      </h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: 40 }}>
        {language === 'zh' ? '最后更新日期：2026年4月16日' : 'Last updated: April 16, 2026'}
      </p>

      {language === 'zh' ? (
        <>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>1. 服务说明</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>Explore China（以下简称"本平台"）提供中国制造产品的展示、询价、订购及相关贸易服务。使用本平台即表示您同意遵守以下服务条款。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>2. 用户注册</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>您需要注册账户才能使用本平台的完整服务。您有义务提供真实、准确的注册信息，并妥善保管账户密码。因账户信息不实或密码泄露导致的损失由用户自行承担。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>3. 订单与交易</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>通过本平台提交的订单需经平台审核确认后生效。产品价格、库存等信息可能随时变更，以下单时的信息为准。平台有权拒绝异常订单。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>4. 知识产权</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>本平台上的所有内容（包括但不限于文字、图片、标识、设计）均受知识产权法保护。未经授权，不得复制、修改、分发或用于商业目的。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>5. 责任限制</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>本平台对产品信息的准确性尽力核实，但不对因产品信息误差、物流延迟、不可抗力等因素造成的损失承担直接责任。因产品质量问题引起的纠纷，平台将协助用户与供应商协商解决。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>6. 争议解决</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>因使用本平台产生的争议，双方应首先通过友好协商解决。协商不成的，任何一方均可向平台所在地有管辖权的人民法院提起诉讼。</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>7. 条款修改</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>本平台保留随时修改服务条款的权利。修改后的条款将在本页面公布，继续使用本平台即视为接受修改后的条款。</p>
        </>
      ) : (
        <>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>1. Service Description</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>Explore China (the "Platform") provides product showcase, inquiry, ordering, and trade-related services for Chinese manufactured products. By using this platform, you agree to these terms of service.</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>2. User Registration</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>You must register an account to use the full services of this platform. You are responsible for providing accurate registration information and keeping your account password secure.</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>3. Orders and Transactions</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>Orders submitted through this platform require review and confirmation before taking effect. Product prices and availability may change at any time. The platform reserves the right to reject abnormal orders.</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>4. Intellectual Property</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>All content on this platform (including but not limited to text, images, logos, designs) is protected by intellectual property laws. Unauthorized copying, modification, distribution, or commercial use is prohibited.</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>5. Liability Limitation</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>The platform strives to ensure product information accuracy but is not directly liable for losses caused by information errors, logistics delays, or force majeure events.</p>

          <h2 style={{ fontSize: 20, fontWeight: 600, marginTop: 32, marginBottom: 12 }}>6. Dispute Resolution</h2>
          <p style={{ lineHeight: 1.8, marginBottom: 16 }}>Disputes arising from the use of this platform shall first be resolved through friendly negotiation. If negotiation fails, either party may file a lawsuit with the competent court at the platform's location.</p>
        </>
      )}
    </div>
  );
}
