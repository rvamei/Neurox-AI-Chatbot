import { useState } from 'react';
import s from './BenefitSection.module.css';
import benefitImg from '../../../assets/Image.png'; // Pastikan path benar

const items = [
  {
    num: '01.',
    title: 'Time Saver',
    desc: 'Automate repetitive tasks and reclaim hours every week with intelligent workflow automation tools.',
    stats: null,
  },
  {
    num: '02.',
    title: 'Smarter Decisions',
    desc: 'Enhances decision-making with accurate data insights, visualizations, and AI-powered recommendations for smarter outcomes.',
    stats: {
      left:  { val: '50%',    lbl: 'Faster Decisions' },
      right: { val: '35,000+', lbl: 'Successfully Delivered Projects' },
    },
  },
  {
    num: '03.',
    title: 'Better Collaboration',
    desc: 'Enhance team productivity with AI-assisted collaboration tools, smart scheduling, and seamless integrations.',
    stats: null,
  },
];

const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18l6-6-6-6" />
  </svg>
);

export default function BenefitSection() {
  const [active, setActive] = useState(1);

  return (
    <section className={s.section}>
      <div className={s.inner}>
        {/* Header */}
        <div className={s.header}>
          <div className={s.hLeft}>
            <span className={s.pill}>Benefit</span>
            <h2 className={s.title}>Transform Your Workflow<br />with AI Advantages</h2>
          </div>
          <div className={s.hRight}>
            <p className={s.desc}>
              Our innovative AI platform empowers you to achieve more with less effort, 
              guiding you from quick setup to impactful outcomes, ensuring precision.
            </p>
          </div>
        </div>

        {/* Body dengan 3 Kolom */}
        <div className={s.body}>
          
          {/* Kolom 1: List Baris */}
          <div className={s.rowsCol}>
            {items.map((item, i) => (
              <div
                key={i}
                className={`${s.row} ${active === i ? s.rowOn : ''}`}
                onClick={() => setActive(i)}
              >
                <span className={`${s.num} ${active === i ? s.numOn : ''}`}>{item.num}</span>
                <span className={`${s.rowLabel} ${active === i ? s.rowLabelOn : ''}`}>{item.title}</span>
              </div>
            ))}
          </div>

          <div className={s.cardCol}>
            <div className={s.card}>
              <h3 className={s.cardTitle}>{items[active].title}</h3>
              <p className={s.cardDesc}>{items[active].desc}</p>

              {items[active].stats && (
                <div className={s.stats}>
                  <div className={s.stat}>
                    <span className={s.statVal}>{items[active].stats.left.val}</span>
                    <span className={s.statLbl}>{items[active].stats.left.lbl}</span>
                  </div>
                  <div className={s.stat}>
                    <span className={s.statVal}>{items[active].stats.right.val}</span>
                    <span className={s.statLbl}>{items[active].stats.right.lbl}</span>
                  </div>
                </div>
              )}

              <div className={s.imgBox}>
                <img src={benefitImg} alt="Benefit Illustration" className={s.benefitImg} />
              </div>
            </div>
          </div>

          {/* Kolom 3: Arrow Buttons */}
          <div className={s.arrowsCol}>
            {items.map((_, i) => (
              <div key={i} className={`${s.arrowWrap} ${active === i ? s.arrowWrapOn : ''}`}>
                <button
                  className={`${s.arrowBtn} ${active === i ? s.arrowBtnOn : ''}`}
                  onClick={() => setActive(i)}
                >
                  <ArrowIcon />
                </button>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}