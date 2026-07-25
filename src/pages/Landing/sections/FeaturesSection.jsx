import s from './FeaturesSection.module.css';

const cards = [
  {
    num: '01.',
    title: 'Real-Time Analytics',
    desc: 'Process data in seconds to deliver insights and instant recommendations with precise and actionable results.',
  },
  {
    num: '02.',
    title: 'Natural Language Processing',
    desc: 'Understand and generate natural text with accurate context for conversations, summaries, or automated writing. Our innovative AI platform empowers you to achieve more with less effort.',
    active: true,
  },
  {
    num: '03.',
    title: 'Personalized Persona',
    desc: 'Tailor AI models to match specific industry requirements or unique project goals with flexible configurations.',
  },
];

export default function FeaturesSection() {
  return (
    <section className={s.section}>
      <div className={s.inner}>
        <div className={s.header}>
          <div className={s.hLeft}>
            <div className={s.pill}>Features</div>
            <h2 className={s.mainTitle}>Simplifying Your<br />Success With AI Power</h2>
          </div>
          <div className={s.hRight}>
            <p className={s.subDesc}>
              Our innovative AI platform empowers you to achieve more with less effort, 
              guiding you from quick setup to impactful outcomes, ensuring precision, speed, and growth.
            </p>
          </div>
        </div>

        <div className={s.grid}>
          {cards.map((item, i) => (
            <div key={i} className={`${s.card} ${item.active ? s.activeCard : ''}`}>
              <div className={s.cardTop}>
                {/* Font angka menggunakan class khusus serif */}
                <span className={s.serifNum}>{item.num}</span>
                <div className={s.iconCircle}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
              </div>
              
              <div className={s.cardBody}>
                <h3 className={s.cardTitle}>{item.title}</h3>
                <p className={s.cardText}>{item.desc}</p>
                {item.active && (
                  <button className={s.learnBtn}>Learn More <span>→</span></button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}