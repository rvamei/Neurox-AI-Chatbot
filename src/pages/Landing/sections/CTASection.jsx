import { Link } from 'react-router-dom';
import s from './CTASection.module.css';

export default function CTASection() {
  return (
    <section className={s.section}>
      <div className={s.container}>
        <div className={s.mainCard}>
          
          {/* Sisi Kiri: Floating Black Box */}
          <div className={s.leftBox}>
            <h3 className={s.boxTitle}>Smarter Decisions</h3>
            <p className={s.boxSub}>
              Enhances decision-making with accurate data insights, visualizations, and AI-powered recommendations for smarter outcomes.
            </p>

            <div className={s.statsGroup}>
              <div className={s.statItem}>
                <span className={s.statNum}>50%</span>
                <span className={s.statLabel}>Faster Decisions</span>
              </div>
              <div className={s.statItem}>
                <span className={s.statNum}>35,000+</span>
                <span className={s.statLabel}>Successfully Delivered Projects</span>
              </div>
            </div>
          </div>

          {/* Sisi Kanan: Konten Utama */}
          <div className={s.rightContent}>
            <h2 className={s.title}>Get Started with<br />Matric Today!</h2>
            <p className={s.description}>
              Download Matric now and unlock the power of AI in your daily chats. It's quick, easy, and free to join!
            </p>
            <Link to="/register" className={s.ctaBtn}>
              Get Professional
            </Link>
          </div>

          {/* Gradasi Oranye Rata Bawah */}
          <div className={s.bottomGlow} />

          {/* Dekorasi Rectangle Miring (Diamond) Sesuai Gambar */}
          <div className={s.rectDecoration}>
            <div className={s.rectOne}></div>
            <div className={s.rectTwo}></div>
          </div>
        </div>
      </div>
    </section>
  );
}