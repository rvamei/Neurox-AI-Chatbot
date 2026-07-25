import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import s from './ContactPage.module.css';

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const contacts = [
  { label: 'Email us',     value: 'Email@gmail.com' },
  { label: 'Call us',      value: '(+12) 345 678 91' },
  { label: 'Our Location', value: 'Crosby Street, NY, US' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div className={s.page}>
      <Navbar />

      <div className={s.heroArea}>
        <div className={s.bgText}>CONTACT</div>
        <div className={s.heroGlow} />

        <div className={s.mainGrid}>

          <div className={s.left}>
            <span className={s.badge}>Benefit</span>
            <h1 className={s.title}>Get in touch</h1>
            <p className={s.desc}>
              Have question or ready to transform your<br />
              business with AI automation?
            </p>

            <div className={s.contactCards}>
              {contacts.map((c, i) => (
                <div key={i} className={s.contactCard}>
                  <div>
                    <p className={s.contactLabel}>{c.label}</p>
                    <p className={s.contactValue}>{c.value}</p>
                  </div>
                  <button className={s.arrowBtn}><ArrowIcon /></button>
                </div>
              ))}
            </div>
          </div>

          <div className={s.right}>
            <div className={s.formBox}>
              <div className={s.formGroup}>
                <label className={s.label}>name</label>
                <input
                  className={s.input}
                  type="text"
                  placeholder="Name"
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                />
              </div>
              <div className={s.formGroup}>
                <label className={s.label}>Email</label>
                <input
                  className={s.input}
                  type="email"
                  placeholder="admin@gmail.com"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                />
              </div>
              <div className={s.formGroup}>
                <label className={s.label}>Message</label>
                <textarea
                  className={s.textarea}
                  placeholder="Your message here.."
                  rows={5}
                  value={form.message}
                  onChange={e => setForm({...form, message: e.target.value})}
                />
              </div>
              <button className={s.submitBtn}>Submit</button>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}