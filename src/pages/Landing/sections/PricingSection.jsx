import { useState } from 'react';
import { Link } from 'react-router-dom';
import s from './PricingSection.module.css';

const plans = [
  {
    name: 'Professional',
    price: 99,
    desc: 'Built for large organizations requiring scalable, AI-powered automation.',
    features: [
      '500 conversations per month',
      'Basic AI chatbot features',
      'Email support',
      'Light Analytics (chat volume, response rate)',
      'Customizable chatbot templates',
    ],
  },
  {
    name: 'Starter',
    price: 29,
    popular: true,
    desc: 'Built for large organizations requiring scalable, AI-powered automation.',
    features: [
      'Unlimited Conversations',
      'Basic AI Training (FAQ + canned responses)',
      'Website Chat Widget',
      'Light Analytics (chat volume, response rate)',
      'Email Support',
    ],
  },
  {
    name: 'Enterprise',
    custom: true,
    desc: 'Built for large organizations requiring scalable, AI-powered automation.',
    features: [
      'Unlimited Conversations (optimized for high volume)',
      'Custom Model Deployment (on-premise / private cloud)',
      'Enterprise-grade Security',
      'Custom Integrations',
      '24/7 Premium Support + SLA',
    ],
  },
];

const CheckIcon = ({ isPopular }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className={s.checkSvg}>
    <circle cx="12" cy="12" r="10" stroke={isPopular ? "#fff" : "#FC3800"} strokeWidth="1.5"/>
    <path d="M8 12L11 15L16 9" stroke={isPopular ? "#fff" : "#FC3800"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function PricingSection() {
  const [isAnnually, setIsAnnually] = useState(true);

  return (
    <section className={s.wrap}>
      <div className={s.inner}>
        <div className={s.hdr}>
          <div className={s.hdrLeft}>
            <span className={s.pill}>Pricing</span>
            <h2 className={s.title}>Simple Pricing</h2>
          </div>
          <div className={s.toggleContainer}>
            <button 
              className={`${s.toggleBtn} ${isAnnually ? s.active : ''}`}
              onClick={() => setIsAnnually(true)}
            >
              Annually
            </button>
            <button 
              className={`${s.toggleBtn} ${!isAnnually ? s.active : ''}`}
              onClick={() => setIsAnnually(false)}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className={s.grid}>
          {plans.map((p, i) => (
            <div key={i} className={`${s.card} ${p.popular ? s.cardPopular : ''}`}>
              <div className={s.cardTop}>
                <p className={s.planName}>{p.name}</p>
                <div className={s.priceBox}>
                  {p.custom ? (
                    <h3 className={s.price}>Custom Pricing</h3>
                  ) : (
                    <h3 className={s.price}>
                      ${p.price} <span className={s.duration}>/month</span>
                    </h3>
                  )}
                </div>
                <Link to="#" className={s.ctaBtn}>Get premium</Link>
                <p className={s.planDesc}>{p.desc}</p>
              </div>

              <div className={s.cardBottom}>
                <ul className={s.featureList}>
                  {p.features.map((feat, idx) => (
                    <li key={idx} className={s.featureItem}>
                      <CheckIcon isPopular={p.popular} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}