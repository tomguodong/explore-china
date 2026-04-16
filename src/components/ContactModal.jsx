import { useEffect } from 'react';
import { MessageCircle, Mail, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const WHATSAPP_NUMBER = '8613923658328';
const EMAILS = ['gwt1502@163.com', 'yuchouchou11@163.com'];

export default function ContactModal({ isOpen, onClose, title }) {
  const { t } = useLanguage();
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, '_blank');
    onClose();
  };

  const handleEmail = () => {
    window.location.href = `mailto:${EMAILS[0]}?subject=Inquiry from Explore China Website&cc=${EMAILS[1]}`;
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>
        <h3 className="modal-title">{title || t.contact?.modalSubtitle || '联系我们'}</h3>
        <p className="modal-subtitle">{t.contact?.modalSubtitle || '请选择您偏好的联系方式'}</p>
        <div className="modal-options">
          <button className="modal-option modal-option--whatsapp" onClick={handleWhatsApp}>
            <div className="modal-option__icon">
              <MessageCircle size={28} />
            </div>
            <div className="modal-option__info">
              <strong>WhatsApp</strong>
              <span>+86 139 2365 8328</span>
            </div>
          </button>
          <button className="modal-option modal-option--email" onClick={handleEmail}>
            <div className="modal-option__icon">
              <Mail size={28} />
            </div>
            <div className="modal-option__info">
              <strong>Email</strong>
              <span>gwt1502@163.com</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
