import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, ShoppingBag, LogOut, ChevronRight, Save, Eye, EyeOff } from 'lucide-react';
import styles from './AccountPage.module.css';

function AccountPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Profile form
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');

  // Password form
  const [oldPwd, setOldPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [pwdMsg, setPwdMsg] = useState('');
  const [pwdLoading, setPwdLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) { navigate('/auth?redirect=/account'); return; }
    fetch('/api/users/me', { headers: { Authorization: 'Bearer ' + token } })
      .then(r => r.json())
      .then(data => {
        if (data.success && data.user) {
          setUser(data.user);
          setDisplayName(data.user.display_name || data.user.username || '');
          setEmail(data.user.email || '');
          setPhone(data.user.phone || '');
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleSaveProfile = () => {
    setSaving(true);
    setSaveMsg('');
    const token = localStorage.getItem('userToken');
    fetch('/api/users/me', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ display_name: displayName, email, phone }),
    })
      .then(r => r.json())
      .then(data => {
        if (data.success) { setSaveMsg('success'); setUser({ ...user, display_name: displayName, email, phone }); }
        else { setSaveMsg('error'); alert(data.error || '保存失败'); }
      })
      .catch(() => { setSaveMsg('error'); })
      .finally(() => setSaving(false));
  };

  const handleChangePassword = () => {
    if (!oldPwd || !newPwd || !confirmPwd) { setPwdMsg('请填写所有字段'); return; }
    if (newPwd !== confirmPwd) { setPwdMsg('两次密码不一致'); return; }
    if (newPwd.length < 6) { setPwdMsg('新密码至少6位'); return; }
    setPwdLoading(true);
    setPwdMsg('');
    const token = localStorage.getItem('userToken');
    fetch('/api/users/password', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
      body: JSON.stringify({ old_password: oldPwd, new_password: newPwd }),
    })
      .then(r => r.json())
      .then(data => {
        if (data.success) { setPwdMsg('success'); setOldPwd(''); setNewPwd(''); setConfirmPwd(''); }
        else { setPwdMsg(data.error || '修改失败'); }
      })
      .catch(() => { setPwdMsg('网络错误'); })
      .finally(() => setPwdLoading(false));
  };

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userInfo');
    navigate('/auth');
  };

  if (loading) return <div className={styles.page}><div className={styles.loading}>加载中...</div></div>;

  const tabs = [
    { key: 'profile', label: '个人信息', icon: User },
    { key: 'password', label: '修改密码', icon: Lock },
    { key: 'orders', label: '我的订单', icon: ShoppingBag },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb}>
          <Link to="/shop">商城</Link>
          <ChevronRight size={14} />
          <span className={styles.current}>个人中心</span>
        </nav>
        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <div className={styles.avatar}>
              {(user?.display_name || user?.username || 'U')[0].toUpperCase()}
            </div>
            <div className={styles.username}>{user?.display_name || user?.username || '用户'}</div>
            <nav className={styles.sidebarNav}>
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button key={tab.key} className={`${styles.sidebarItem} ${activeTab === tab.key ? styles.sidebarItemActive : ''}`} onClick={() => { if (tab.key === 'orders') navigate('/shop/orders'); else setActiveTab(tab.key); }}>
                    <Icon size={18} />
                    <span>{tab.label}</span>
                    {tab.key === 'orders' && <ChevronRight size={14} className={styles.sidebarArrow} />}
                  </button>
                );
              })}
              <button className={styles.sidebarItem} onClick={handleLogout} style={{ marginTop: 'auto', color: '#dc2626' }}>
                <LogOut size={18} />
                <span>退出登录</span>
              </button>
            </nav>
          </aside>
          <main className={styles.main}>
            {activeTab === 'profile' && (
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>个人信息</h2>
                <div className={styles.form}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>用户名</label>
                    <input className={styles.input} value={user?.username || ''} disabled />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>昵称</label>
                    <input className={styles.input} value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder="请输入昵称" />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>邮箱</label>
                    <input className={styles.input} type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="请输入邮箱" />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>手机号</label>
                    <input className={styles.input} type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="请输入手机号" />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>注册时间</label>
                    <input className={styles.input} value={user?.created_at ? new Date(user.created_at).toLocaleString('zh-CN') : '-'} disabled />
                  </div>
                  <button className={styles.saveBtn} onClick={handleSaveProfile} disabled={saving}>
                    <Save size={16} />
                    {saving ? '保存中...' : '保存修改'}
                  </button>
                  {saveMsg === 'success' && <div className={styles.successMsg}>✓ 信息已更新</div>}
                </div>
              </div>
            )}
            {activeTab === 'password' && (
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>修改密码</h2>
                <div className={styles.form}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>当前密码</label>
                    <div className={styles.pwdInput}>
                      <input className={styles.input} type={showOld ? 'text' : 'password'} value={oldPwd} onChange={e => setOldPwd(e.target.value)} placeholder="请输入当前密码" />
                      <button className={styles.eyeBtn} onClick={() => setShowOld(!showOld)} type="button">{showOld ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>新密码</label>
                    <div className={styles.pwdInput}>
                      <input className={styles.input} type={showNew ? 'text' : 'password'} value={newPwd} onChange={e => setNewPwd(e.target.value)} placeholder="至少6位字符" />
                      <button className={styles.eyeBtn} onClick={() => setShowNew(!showNew)} type="button">{showNew ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>确认新密码</label>
                    <div className={styles.pwdInput}>
                      <input className={styles.input} type={showConfirm ? 'text' : 'password'} value={confirmPwd} onChange={e => setConfirmPwd(e.target.value)} placeholder="再次输入新密码" />
                      <button className={styles.eyeBtn} onClick={() => setShowConfirm(!showConfirm)} type="button">{showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}</button>
                    </div>
                  </div>
                  {pwdMsg && pwdMsg !== 'success' && <div className={styles.errorMsg}>{pwdMsg}</div>}
                  {pwdMsg === 'success' && <div className={styles.successMsg}>✓ 密码已修改</div>}
                  <button className={styles.saveBtn} onClick={handleChangePassword} disabled={pwdLoading}>
                    <Lock size={16} />
                    {pwdLoading ? '修改中...' : '修改密码'}
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default AccountPage;
