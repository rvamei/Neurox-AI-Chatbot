import { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import CTASection from '../Landing/sections/CTASection';
import faqImg from '../../assets/faq.png';
import s from './FAQPage.module.css';

const ChevronDown = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const ChevronUp = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M18 15L12 9L6 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const faqs = [
  {
    q: 'What is this AI chatbot and how does it work?',
    a: 'This AI chatbot uses advanced natural language processing to understand your questions and generate human-like responses in real time. It learns from large datasets, allowing it to provide helpful answers.',
  },
  {
    q: 'Is my data safe when chatting with the AI?',
    a: 'Yes, we use end-to-end encryption and comply with all major data protection regulations including GDPR. Your conversations are never shared with third parties.',
  },
  {
    q: 'Can I integrate this AI chatbot into my own website or app?',
    a: 'Absolutely! Our API supports seamless integration with any platform or framework. We provide detailed documentation and SDKs for popular languages.',
  },
  {
    q: 'Does the AI support multiple languages?',
    a: 'Yes, we support over 50 languages with high accuracy, including English, Spanish, French, German, Japanese, and many more.',
  },
  {
    q: 'Is there a free plan available?',
    a: 'We offer a 14-day free trial on all plans with no credit card required. After the trial, you can choose the plan that best fits your needs.',
  },
];

export default function FAQPage() {
  const [open, setOpen] = useState(0);

  return (
    <div className={s.page}>
      <Navbar />
      

      <div className={s.glowContainer}>
        <div className={s.heroGlow} />
      </div>

      <section className={s.hero}>
        <div className={s.heroLeft}>
          <span className={s.badge}>Support</span>
          <h1 className={s.heroTitle}>
            Frequently<br />Asked Question
          </h1>
        </div>
        <div className={s.heroRight}>
          <div className={s.imgWrapper}>
            <img src={faqImg} alt="Neurox Dashboard" className={s.heroImg} />
          </div>
        </div>
      </section>

      <section className={s.faqSection}>
        {/* Left */}
        <div className={s.faqLeft}>
          <span className={s.badge}>General</span>
          <h2 className={s.faqTitle}>General<br />Question</h2>
        </div>

        <div className={s.faqList}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`${s.faqItem} ${open === i ? s.faqItemOpen : ''}`}
            >
              <div
                className={s.faqRow}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <span className={s.faqNum}>0{i + 1}.</span>
                <span className={s.faqQ}>{faq.q}</span>
                <button className={`${s.faqBtn} ${open === i ? s.faqBtnOn : ''}`}>
                  {open === i ? <ChevronUp /> : <ChevronDown />}
                </button>
              </div>
              {open === i && (
                <div className={s.faqAnswer}>
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}
