import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Eye, EyeOff, LogIn, UserPlus } from 'lucide-react';
import styles from './AuthPage.module.css';

function AuthPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/shop';

  const [tab, setTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Login form
  const [loginForm, setLoginForm] = useState({
    username: '',
    password: '',
  });

  // Register form
  const [registerForm, setRegisterForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    company: '',
    country: '',
    region: '',
  });

  // Country/Region data
  const countries = [
    { code: 'CN', name: '中国', regions: ['北京', '上海', '广东', '浙江', '江苏', '山东', '四川', '湖北', '福建', '河南', '河北', '湖南', '安徽', '辽宁', '陕西', '重庆', '天津', '其他'] },
    { code: 'US', name: '美国', regions: ['California', 'New York', 'Texas', 'Florida', 'Illinois', '其他'] },
    { code: 'VN', name: '越南', regions: ['河内', '胡志明市', '岘港', '海防', '其他'] },
    { code: 'ES', name: '西班牙', regions: ['马德里', '巴塞罗那', '瓦伦西亚', '其他'] },
    { code: 'IT', name: '意大利', regions: ['罗马', '米兰', '那不勒斯', '其他'] },
    { code: 'RU', name: '俄罗斯', regions: ['莫斯科', '圣彼得堡', '其他'] },
    { code: 'JP', name: '日本', regions: ['东京', '大阪', '名古屋', '其他'] },
    { code: 'KR', name: '韩国', regions: ['首尔', '釜山', '其他'] },
    { code: 'TH', name: '泰国', regions: ['曼谷', '清迈', '其他'] },
    { code: 'MY', name: '马来西亚', regions: ['吉隆坡', '槟城', '其他'] },
    { code: 'SG', name: '新加坡', regions: ['新加坡'] },
    { code: 'IN', name: '印度', regions: ['孟买', '新德里', '班加罗尔', '其他'] },
    { code: 'DE', name: '德国', regions: ['柏林', '慕尼黑', '法兰克福', '其他'] },
    { code: 'FR', name: '法国', regions: ['巴黎', '里昂', '其他'] },
    { code: 'GB', name: '英国', regions: ['伦敦', '曼彻斯特', '其他'] },
    { code: 'AU', name: '澳大利亚', regions: ['悉尼', '墨尔本', '其他'] },
    { code: 'BR', name: '巴西', regions: ['圣保罗', '里约热内卢', '其他'] },
    { code: 'AE', name: '阿联酋', regions: ['迪拜', '阿布扎比', '其他'] },
    { code: 'SA', name: '沙特阿拉伯', regions: ['利雅得', '吉达', '其他'] },
    { code: 'OTHER', name: '其他', regions: [] },
  ];

  const selectedCountry = countries.find(c => c.code === registerForm.country);
  const regions = selectedCountry?.regions || [];

  const handleLoginChange = (field, value) => {
    setLoginForm((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleRegisterChange = (field, value) => {
    setRegisterForm((prev) => ({ ...prev, [field]: value }));
    // 当国家变更时，清空地区
    if (field === 'country') {
      setRegisterForm((prev) => ({ ...prev, region: '' }));
    }
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginForm.username || !loginForm.password) {
      setError('请输入用户名和密码');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginForm.username,
          password: loginForm.password,
        }),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem('userToken', data.token);
        localStorage.setItem('userInfo', JSON.stringify(data.user));
        navigate(redirect);
      } else {
        setError(data.error || '登录失败');
      }
    } catch {
      setError('网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const { username, email, password, confirmPassword } = registerForm;

    if (!username || !email || !password) {
      setError('用户名、邮箱和密码为必填项');
      return;
    }

    if (password.length < 6) {
      setError('密码长度至少6位');
      return;
    }

    if (password !== confirmPassword) {
      setError('两次输入的密码不一致');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          email,
          password,
          company: registerForm.company,
          country: registerForm.country,
          region: registerForm.region,
        }),
      });

      const data = await res.json();

      if (data.success) {
        // Auto-login after register
        const loginRes = await fetch('/api/users/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        });
        const loginData = await loginRes.json();

        if (loginData.success) {
          localStorage.setItem('userToken', loginData.token);
          localStorage.setItem('userInfo', JSON.stringify(loginData.user));
          navigate(redirect);
        } else {
          setTab('login');
          setError('注册成功，请登录');
        }
      } else {
        setError(data.error || '注册失败');
      }
    } catch {
      setError('网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logo}>
          <Link to="/">
            <img src="/images/logo.jpg" alt="Explore China" className={styles.logoImg} />
          </Link>
          <Link to="/" className={styles.logoText}>
            Explore <span>China</span>
          </Link>
        </div>

        {/* Tab 切换 */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === 'login' ? styles.tabActive : ''}`}
            onClick={() => { setTab('login'); setError(''); }}
          >
            <LogIn size={16} />
            登录
          </button>
          <button
            className={`${styles.tab} ${tab === 'register' ? styles.tabActive : ''}`}
            onClick={() => { setTab('register'); setError(''); }}
          >
            <UserPlus size={16} />
            注册
          </button>
        </div>

        {/* 错误提示 */}
        {error && <div className={styles.error}>{error}</div>}

        {/* 登录表单 */}
        {tab === 'login' && (
          <form className={styles.form} onSubmit={handleLogin}>
            <div className={styles.formGroup}>
              <label>用户名</label>
              <input
                type="text"
                placeholder="请输入用户名"
                value={loginForm.username}
                onChange={(e) => handleLoginChange('username', e.target.value)}
                autoComplete="username"
              />
            </div>
            <div className={styles.formGroup}>
              <label>密码</label>
              <div className={styles.passwordWrapper}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="请输入密码"
                  value={loginForm.password}
                  onChange={(e) => handleLoginChange('password', e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className={styles.togglePassword}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? '登录中...' : '登录'}
            </button>
            <p className={styles.switchText}>
              还没有账号？{' '}
              <button type="button" onClick={() => { setTab('register'); setError(''); }}>
                立即注册
              </button>
            </p>
          </form>
        )}

        {/* 注册表单 */}
        {tab === 'register' && (
          <form className={styles.form} onSubmit={handleRegister}>
            <div className={styles.formGroup}>
              <label>用户名 *</label>
              <input
                type="text"
                placeholder="请输入用户名"
                value={registerForm.username}
                onChange={(e) => handleRegisterChange('username', e.target.value)}
                autoComplete="username"
              />
            </div>
            <div className={styles.formGroup}>
              <label>邮箱 *</label>
              <input
                type="email"
                placeholder="请输入邮箱"
                value={registerForm.email}
                onChange={(e) => handleRegisterChange('email', e.target.value)}
                autoComplete="email"
              />
            </div>
            <div className={styles.formGroup}>
              <label>密码 *</label>
              <div className={styles.passwordWrapper}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="请输入密码（至少6位）"
                  value={registerForm.password}
                  onChange={(e) => handleRegisterChange('password', e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className={styles.togglePassword}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>确认密码 *</label>
              <div className={styles.passwordWrapper}>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="请再次输入密码"
                  value={registerForm.confirmPassword}
                  onChange={(e) => handleRegisterChange('confirmPassword', e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className={styles.togglePassword}
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className={styles.formGroup}>
              <label>国家/地区 *</label>
              <select
                value={registerForm.country}
                onChange={(e) => handleRegisterChange('country', e.target.value)}
                className={styles.select}
              >
                <option value="">请选择国家</option>
                {countries.map(c => (
                  <option key={c.code} value={c.code}>{c.name}</option>
                ))}
              </select>
            </div>
            {regions.length > 0 && (
              <div className={styles.formGroup}>
                <label>省/州 *</label>
                <select
                  value={registerForm.region}
                  onChange={(e) => handleRegisterChange('region', e.target.value)}
                  className={styles.select}
                >
                  <option value="">请选择地区</option>
                  {regions.map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
            )}
            <div className={styles.formGroup}>
              <label>公司名称（选填）</label>
              <input
                type="text"
                placeholder="请输入公司名称"
                value={registerForm.company}
                onChange={(e) => handleRegisterChange('company', e.target.value)}
              />
            </div>
            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? '注册中...' : '注册'}
            </button>
            <p className={styles.switchText}>
              已有账号？{' '}
              <button type="button" onClick={() => { setTab('login'); setError(''); }}>
                立即登录
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default AuthPage;
