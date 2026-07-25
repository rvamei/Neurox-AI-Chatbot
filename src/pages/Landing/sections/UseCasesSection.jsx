import s from './UseCasesSection.module.css';
import photoImage from '../../../assets/Image.png';
import statisticsImage from '../../../assets/statistics.png';

export default function UseCasesSection() {
  return (
    <section className={s.section}>
      <div className={s.inner}>
        <div className={s.header}>
          <div className={s.pill}>Use Case</div>
          <h2 className={s.title}>Smarter Use Cases</h2>
          <p className={s.headerDesc}>
            Discover how our AI tool streamlines workflows, adapts across industries, 
            delivering insights with precision, speed, and scalability.
          </p>
        </div>

        <div className={s.mainGrid}>
          <div className={s.leftCol}>
            <div className={s.photoBox}>
              <img src={photoImage} alt="Use Case Preview" className={s.mainImage} />
            </div>
            
            <div className={s.marketingCard}>
              <h3 className={s.cardTitleSmall}>Marketing Upgrade</h3>
              <p className={s.cardDescSmall}>
                Analyze customer behavior and create targeted campaigns that increase engagement.
              </p>
            </div>
          </div>

          <div className={s.rightCol}>
            <div className={s.nlpCard}>
              <div className={s.statsPreview}>
                <img src={statisticsImage} alt="Statistics NLP" className={s.statsImage} />
              </div>
              
              <div className={s.nlpText}>
                <h3 className={s.cardTitle}>Natural Language</h3>
                <p className={s.cardDesc}>
                  Understand and respond to language, improving communication and experience, making AI seamless.
                </p>
                
                <div className={s.actions}>
                  <button className={s.btnNav}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button className={`${s.btnNav} ${s.btnActive}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}