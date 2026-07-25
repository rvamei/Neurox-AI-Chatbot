import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';
import CTASection from '../../Landing/sections/CTASection';
import s from './SingleBlogPage.module.css';
import { Link } from 'react-router-dom';

const Tag = ({ label }) => <span className={s.tag}>{label}</span>;

const Img = ({ className }) => (
  <div className={className}>
    <svg width="100%" height="100%" viewBox="0 0 190 190" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ maxWidth: '140px', maxHeight: '140px' }}>
      <g opacity="0.2">
        <path d="M160.312 29.6875H29.6875C26.5381 29.6875 23.5176 30.9386 21.2906 33.1656C19.0636 35.3926 17.8125 38.4131 17.8125 41.5625V148.438C17.8125 151.587 19.0636 154.607 21.2906 156.834C23.5176 159.061 26.5381 160.312 29.6875 160.312H160.312C163.462 160.312 166.482 159.061 168.709 156.834C170.936 154.607 172.188 151.587 172.188 148.438V41.5625C172.188 38.4131 170.936 35.3926 168.709 33.1656C166.482 30.9386 163.462 29.6875 160.312 29.6875ZM160.312 41.5625V117.822L140.964 98.4809C139.861 97.3779 138.552 96.5029 137.111 95.906C135.67 95.309 134.126 95.0018 132.566 95.0018C131.006 95.0018 129.462 95.309 128.021 95.906C126.58 96.5029 125.271 97.3779 124.168 98.4809L109.324 113.325L76.668 80.6684C74.4412 78.4431 71.4219 77.193 68.2738 77.193C65.1257 77.193 62.1065 78.4431 59.8797 80.6684L29.6875 110.861V41.5625H160.312ZM29.6875 127.656L68.2812 89.0625L127.656 148.438H29.6875V127.656ZM160.312 148.438H144.452L117.733 121.719L132.577 106.875L160.312 134.618V148.438ZM106.875 74.2188C106.875 72.4573 107.397 70.7353 108.376 69.2707C109.355 67.8061 110.746 66.6645 112.373 65.9904C114 65.3164 115.791 65.14 117.519 65.4836C119.246 65.8273 120.833 66.6755 122.079 67.9211C123.324 69.1666 124.173 70.7536 124.516 72.4812C124.86 74.2089 124.684 75.9996 124.01 77.627C123.335 79.2544 122.194 80.6454 120.729 81.624C119.265 82.6027 117.543 83.125 115.781 83.125C113.419 83.125 111.154 82.1867 109.484 80.5164C107.813 78.8462 106.875 76.5808 106.875 74.2188Z" fill="#110E0D"/>
      </g>
    </svg>
  </div>
);

const related = [
  { tags: ['Blog', 'AI Chatbot'], title: 'AI Chatbots vs. Human Agents',       slug: 'chatbots-vs-human-agents' },
  { tags: ['Blog', 'AI Chatbot'], title: 'Why Your Business Needs an AI',       slug: 'business-needs-ai' },
  { tags: ['Blog', 'AI Chatbot'], title: 'The Future of Conversational AI',      slug: 'future-conversational-ai' },
  { tags: ['Blog', 'AI Chatbot'], title: 'The Power of AI in E-Commerce',       slug: 'ai-ecommerce' },
];

export default function SingleBlogPage() {
  return (
    <div className={s.page}>
      <Navbar />

      <div className={s.heroGlow} />

      <article className={s.article}>
        <div className={s.articleHeader}>
          <h1 className={s.title}>
            How AI Chatbots Are<br />Transforming Customer Support
          </h1>
          <div className={s.tagRow}>
            <Tag label="Blog" />
            <Tag label="AI Chatbot" />
          </div>
        </div>

        <div className={s.heroImg}>
          <svg width="100%" height="100%" viewBox="0 0 294 249" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ maxWidth: '200px', maxHeight: '200px' }}>
            <path d="M270.75 0H22.5625C16.5786 0 10.8397 2.37711 6.6084 6.6084C2.37711 10.8397 0 16.5786 0 22.5625V225.625C0 231.609 2.37711 237.348 6.6084 241.579C10.8397 245.81 16.5786 248.188 22.5625 248.188H270.75C276.734 248.188 282.473 245.81 286.704 241.579C290.935 237.348 293.312 231.609 293.312 225.625V22.5625C293.312 16.5786 290.935 10.8397 286.704 6.6084C282.473 2.37711 276.734 0 270.75 0ZM270.75 22.5625V167.456L233.987 130.707C231.892 128.612 229.405 126.949 226.667 125.815C223.929 124.681 220.995 124.097 218.031 124.097C215.068 124.097 212.134 124.681 209.396 125.815C206.658 126.949 204.171 128.612 202.075 130.707L173.872 158.911L111.825 96.8636C107.595 92.6355 101.858 90.2605 95.8765 90.2605C89.8951 90.2605 84.1585 92.6355 79.9277 96.8636L22.5625 154.229V22.5625H270.75ZM22.5625 186.141L95.8906 112.812L208.703 225.625H22.5625V186.141ZM270.75 225.625H240.615L189.849 174.859L218.052 146.656L270.75 199.368V225.625ZM169.219 84.6094C169.219 81.2625 170.211 77.9909 172.071 75.2081C173.93 72.4253 176.573 70.2564 179.665 68.9756C182.757 67.6948 186.159 67.3597 189.442 68.0126C192.724 68.6656 195.74 70.2772 198.106 72.6438C200.473 75.0104 202.084 78.0256 202.737 81.3081C203.39 84.5906 203.055 87.993 201.774 91.0851C200.494 94.1772 198.325 96.82 195.542 98.6794C192.759 100.539 189.487 101.531 186.141 101.531C181.653 101.531 177.349 99.7484 174.175 96.575C171.002 93.4015 169.219 89.0973 169.219 84.6094Z" 
              fill="#BFBFBF" 
            />
          </svg>
        </div>

        <div className={s.body}>
          <p>
            Customer support is going through a major shift. Today's users expect fast responses, 24/7 service, and personalized
            experiences — something traditional support teams struggle to deliver consistently. This is where AI chatbots come in. They
            are not just simple automated responders; modern AI chatbots understand context, learn from interactions, and scale
            customer service far beyond what human teams alone can handle. Below is a deep dive into how AI chatbots are changing the customer support landscape and why so many companies are
            adopting them.
          </p>

          <h2>1. Instant Replies, 24/7 Availability</h2>
          <p>
            One of the biggest advantages of AI chatbots is their ability to provide round-the-clock support. Customers no
            longer need to wait for business hours or stay on hold for long periods.
          </p>
          <p>AI chatbots deliver:</p>
          <ul>
            <li>Instant responses to frequently asked questions</li>
            <li>Consistent answers with zero delays</li>
            <li>Support across multiple time zones</li>
          </ul>
          <p>
            This creates a smoother experience and reduces customer frustration, especially for urgent or high-volume issues.
          </p>

          <h2>Reduced Support Workload for Human Agents</h2>
          <p>
            AI chatbots handle the repetitive, high-volume tasks that usually overwhelm support teams.
          </p>
          <p>Examples include:</p>
          <ul>
            <li>Password resets</li>
            <li>Order status updates</li>
            <li>Basic troubleshooting</li>
            <li>Product information inquiries</li>
          </ul>
          <p>
            By automating these tasks, companies can free up human agents to focus on complex or sensitive issues that
            require empathy, negotiation, or critical thinking. This improves both team productivity and job satisfaction.
          </p>

          <h2>Conclusion</h2>
          <p>
            AI chatbots are reshaping the future of customer support by making service faster, smarter, and more scalable.
            They automate repetitive tasks, provide 24/7 availability, offer personalized solutions, and work seamlessly with
            human agents to create a better overall experience. As technology continues to advance, AI chatbots will only
            become more capable — transforming customer support from a reactive function into a proactive, intelligent
            service engine.
          </p>
        </div>
      </article>

      <section className={s.moreSection}>
        <div className={s.moreInner}>
          <span className={s.moreBadge}>Another Articles</span>
          <h2 className={s.moreTitle}>Read Another Articles</h2>

          <div className={s.moreGrid}>
            {related.map((r, i) => (
              <Link key={i} to={`/blog/${r.slug}`} className={s.moreCard}>
                <Img className={s.moreImg} />
                <div className={s.moreBody}>
                  <div className={s.moreTagRow}>
                    {r.tags.map(t => <Tag key={t} label={t} />)}
                  </div>
                  <h3 className={s.moreCardTitle}>{r.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </div>
  );
}