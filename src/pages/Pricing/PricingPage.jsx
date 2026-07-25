import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import s from './PricingPage.module.css';
import CTASection from '../Landing/sections/CTASection';

const Check = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{flexShrink:0}}>
    <circle cx="10" cy="10" r="9" stroke="#FC3800" strokeWidth="1.5"/>
    <path d="M6.5 10.5L8.5 12.5L13.5 7.5" stroke="#FC3800" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckWhite = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{flexShrink:0}}>
    <circle cx="10" cy="10" r="9" stroke="#FC3B00" strokeWidth="1.5"/>
    <path d="M6.5 10.5L8.5 12.5L13.5 7.5" stroke="#FC3B00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronDown = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M4.5 6.75L9 11.25L13.5 6.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ChevronUp = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="M13.5 11.25L9 6.75L4.5 11.25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const plans = [
  {
    name: 'Starter',
    price: { annually: 29, yearly: 23 },
    desc: 'Perfect for small businesses and startups looking to enhance customer.',
    features: [
      'Unlimited conversations',
      'Custom AI model training',
      'API access & integrations',
      'Predefined Templates',
      'Standard Support',
    ],
    cta: 'Get Premium',
  },
  {
    name: 'Professional',
    price: { annually: 99, yearly: 79 },
    desc: 'Ideal for growing businesses needing more automation.',
    features: [
      'Unlimited conversations',
      'Custom AI model training',
      'API access & integrations',
      'Dedicated account manager',
      '1 integration',
      'Predefined Templates',
    ],
    cta: 'Get Premium',
    popular: true,
  },
  {
    name: 'Enterprise',
    custom: true,
    desc: 'Built for large organizations requiring scalable, AI-powered automation.',
    features: [
      'Unlimited conversations',
      'Custom AI model training',
      'API access & integrations',
      'Dedicated account manager',
      'Predefined Templates',
    ],
    cta: 'Get Premium',
  },
];

const faqs = [
  {
    q: 'What is this AI chatbot and how does it work?',
    a: 'This AI chatbot uses advanced natural language processing to understand your questions and generate human-like responses in real time. It learns from large datasets, allowing it to provide helpful answers.',
  },
  { q: 'Is my data safe when chatting with the AI?',         a: 'Yes, we use end-to-end encryption and comply with all major data protection regulations.' },
  { q: 'Can I integrate this AI chatbot into my own website or app?', a: 'Absolutely! Our API supports seamless integration with any platform.' },
  { q: 'Does the AI support multiple languages?',             a: 'Yes, we support over 50 languages with high accuracy.' },
  { q: 'Is there a free plan available?',                     a: 'We offer a 14-day free trial on all plans, no credit card required.' },
];

export default function PricingPage() {
  const [annually, setAnnually] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className={s.page}>
      <Navbar />

      <div className={s.figmaSvgGlow}>
        <svg width="1440" height="1455" viewBox="0 0 1440 1455" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.9" filter="url(#filter0_f_686_5086)">
            <ellipse cx="659.658" cy="478.62" rx="1080.92" ry="130.016" transform="rotate(35.1505 659.658 478.62)" fill="#FC3B00"/>
          </g>
          <defs>
            <filter id="filter0_f_686_5086" x="-727.361" y="-652.81" width="2774.04" height="2262.86" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
              <feFlood flood-opacity="0" result="BackgroundImageFix"/>
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
              <feGaussianBlur stdDeviation="250" result="effect1_foregroundBlur_686_5086"/>
            </filter>
          </defs>
        </svg>
      </div>

      <section className={s.hero}>
        <div className={s.heroInner}>
          <h1 className={s.heroTitle}>
            Flexible Plans for<br />Every Stage of Growth
          </h1>
          <p className={s.heroDesc}>
            Whether you're just starting or scaling your affiliate empire, choose the plan that fits<br />
            your business best. Simple pricing, no hidden fees.
          </p>

          <div className={s.toggle}>
            <button
              className={`${s.toggleBtn} ${annually ? s.toggleBtnOn : s.toggleBtnOff}`}
              onClick={() => setAnnually(true)}
            >Annually</button>
            <button
              className={`${s.toggleBtn} ${!annually ? s.toggleBtnOn : s.toggleBtnOff}`}
              onClick={() => setAnnually(false)}
            >Yearly</button>
          </div>
        </div>
      </section>

      <section className={s.cardsSection}>
        <div className={s.cardsInner}>
          <div className={s.cardsGrid}>
            {plans.map((plan, i) => (
              <div key={i} className={`${s.card} ${plan.popular ? s.cardPopular : ''}`}>

                {/* Top Box */}
                <div className={`${s.cardTop} ${plan.popular ? s.cardTopPopular : ''}`}>
                  <p className={s.planName}>{plan.name}</p>
                  {plan.custom ? (
                    <h3 className={s.customPrice}>Custom Pricing</h3>
                  ) : (
                    <div className={s.priceRow}>
                      <span className={s.dollar}>$</span>
                      <span className={s.priceNum}>{annually ? plan.price.annually : plan.price.yearly}</span>
                      <span className={s.pricePer}>/month</span>
                    </div>
                  )}
                  <p className={s.planDesc}>{plan.desc}</p>
                </div>

                <div className={`${s.cardBottom} ${plan.popular ? s.cardBottomPopular : ''}`}>
                  <p className={s.featuresLabel}>Features</p>
                  <p className={s.featuresDesc}>Built for large organizations requiring scalable, AI-powered automation.</p>
                  <ul className={s.featureList}>
                    {plan.features.map((f, j) => (
                      <li key={j} className={s.featureItem}>
                        {plan.popular ? <CheckWhite /> : <Check />}
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/register"
                    className={`${s.cardCta} ${plan.popular ? s.cardCtaPopular : ''}`}
                  >
                    {plan.cta}
                  </Link>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>


      <section className={s.faqSection}>
        <div className={s.faqInner}>
          <div className={s.faqLeft}>
            <span className={s.faqBadge}>General</span>
            <h2 className={s.faqTitle}>General<br />Question</h2>
          </div>
          <div className={s.faqRight}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`${s.faqItem} ${openFaq === i ? s.faqItemOpen : ''}`}
              >
                <div className={s.faqRow} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span className={s.faqNum}>0{i + 1}.</span>
                  <span className={s.faqQ}>{faq.q}</span>
                  <button className={`${s.faqBtn} ${openFaq === i ? s.faqBtnOpen : ''}`}>
                    {openFaq === i ? <ChevronUp /> : <ChevronDown />}
                  </button>
                </div>
                {openFaq === i && (
                  <div className={s.faqAnswer}>
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}