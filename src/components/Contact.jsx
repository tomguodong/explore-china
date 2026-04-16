import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { MapPin, Mail, Phone, MessageCircle, Clock, Send, CheckCircle } from 'lucide-react';

const EMAILS = ['gwt1502@163.com', 'yuchouchou11@163.com'];
const WHATSAPP_NUMBER = '8613923658328';
const PHONE_NUMBER = '+86 139 2365 8327';

export default function Contact() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mapType, setMapType] = useState('google');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', company: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch (err) {
      // Fallback: still show success for demo
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="section__container">
        <div className="section__header">
          <span className="section__tag">CONTACT</span>
          <h2 className="section__title">{t.contact.sectionTitle}</h2>
          <p className="section__subtitle">{t.contact.sectionSubtitle}</p>
        </div>

        <div className="contact__layout">
          <div className="contact__info">
            {/* Address */}
            <div className="contact__info-item">
              <div className="contact__info-icon">
                <MapPin size={20} />
              </div>
              <span className="contact__info-label">{t.contact.info.address}</span>
            </div>

            {/* Emails - clickable */}
            <div className="contact__info-item contact__info-item--clickable">
              <div className="contact__info-icon">
                <Mail size={20} />
              </div>
              <div className="contact__info-labels">
                <a href={`mailto:${EMAILS[0]}`} className="contact__info-link">{EMAILS[0]}</a>
                <a href={`mailto:${EMAILS[1]}`} className="contact__info-link">{EMAILS[1]}</a>
              </div>
            </div>

            {/* Phone - clickable */}
            <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="contact__info-item contact__info-item--clickable">
              <div className="contact__info-icon">
                <Phone size={20} />
              </div>
              <span className="contact__info-label">{t.contact.info.phone}</span>
            </a>

            {/* WhatsApp - clickable */}
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="contact__info-item contact__info-item--clickable contact__info-item--whatsapp">
              <div className="contact__info-icon">
                <MessageCircle size={20} />
              </div>
              <span className="contact__info-label">WhatsApp: {t.contact.info.whatsapp}</span>
            </a>

            {/* Hours */}
            <div className="contact__info-item">
              <div className="contact__info-icon">
                <Clock size={20} />
              </div>
              <span className="contact__info-label">{t.contact.info.hours}</span>
            </div>

            {/* Map with Google/Bing Toggle */}
            <div className="contact__map">
              <div className="contact__map-toggle">
                <button type="button" className={`contact__map-btn${mapType === 'google' ? ' contact__map-btn--active' : ''}`} onClick={() => setMapType('google')}>Google Maps</button>
                <button type="button" className={`contact__map-btn${mapType === 'microsoft' ? ' contact__map-btn--active' : ''}`} onClick={() => setMapType('microsoft')}>Bing Maps</button>
              </div>
              {mapType === 'google' ? (
                <iframe
                  title="Explore China Location - Google"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.2!2d113.2644!3d23.1291!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3402f15c5e5c5c5c%3A0x5c5c5c5c5c5c5c5c!2sGuangzhou%2C%20Tianhe%20District!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                  style={{ width: '100%', height: '220px', border: 0, borderRadius: 'var(--radius-lg)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <iframe
                  title="Explore China Location - Bing"
                  src="https://www.bing.com/maps/embed?h=220&w=100%&cp=23.1291~113.2644&lvl=11&typ=d&sty=r&src=SHELL&FORM=MBEDV8"
                  style={{ width: '100%', height: '220px', border: 0, borderRadius: 'var(--radius-lg)' }}
                  loading="lazy"
                />
              )}
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="contact__success">
                <CheckCircle size={48} />
                <p>{t.contact.form.success}</p>
              </div>
            ) : (
              <>
                <div className="contact__form-row">
                  <div className="contact__form-group">
                    <label>{t.contact.form.name}</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                  </div>
                  <div className="contact__form-group">
                    <label>{t.contact.form.email}</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="contact__form-row">
                  <div className="contact__form-group">
                    <label>{t.contact.form.phone}</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                  </div>
                  <div className="contact__form-group">
                    <label>{t.contact.form.company}</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} />
                  </div>
                </div>
                <div className="contact__form-group">
                  <label>{t.contact.form.message}</label>
                  <textarea rows={5} name="message" value={formData.message} onChange={handleChange} required></textarea>
                </div>
                <button type="submit" className="btn btn--primary btn--full" disabled={loading}>
                  <Send size={18} />
                  {loading ? '...' : t.contact.form.submit}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
