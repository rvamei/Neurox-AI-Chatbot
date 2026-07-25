import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import CTASection from '../Landing/sections/CTASection';
import blogImg from '../../assets/Image.png';
import s from './BlogPage.module.css';

/* ── Tag pill ── */
const Tag = ({ label }) => <span className={s.tag}>{label}</span>;

/* ── Image placeholder using asset ── */
const BlogImg = ({ className }) => (
  <div className={className}>
    <img src={blogImg} alt="blog" className={s.imgAsset} />
  </div>
);

/* ── Featured article ── */
const featured = {
  tags: ['Blog', 'AI Chatbot'],
  title: 'How AI Chatbots Are Transforming Customer Support',
  desc: 'AI chatbots are redefining how businesses handle customer service by providing instant, accurate, and personalized responses—24/7. Instead of waiting in long queues or dealing with inconsistent human support…',
  slug: 'how-ai-chatbots-transforming-customer-support',
};

/* ── Popular posts ── */
const popularPosts = [
  { tags: ['Blog', 'AI Chatbot'], title: 'The Future of Conversational AI',    slug: 'future-conversational-ai' },
  { tags: ['Blog', 'AI Chatbot'], title: 'Why Your Business Needs an AI',       slug: 'business-needs-ai' },
  { tags: ['Blog', 'AI Chatbot'], title: 'AI Chatbots vs. Human Agents',        slug: 'chatbots-vs-human-agents' },
];

/* ── Related posts ── */
const relatedPosts = [
  { title: '10 Real Use Cases of AI Chatbots Across Industries', date: 'July 14, 2015',     slug: 'use-cases-ai-chatbots' },
  { title: 'How to Train Your AI Chatbot',                        date: 'December 29, 2012', slug: 'train-ai-chatbot' },
  { title: 'The Power of AI in E-Commerce',                       date: 'April 28, 2016',    slug: 'ai-ecommerce' },
  { title: 'Top Mistakes to Avoid When Implementing an AI',       date: 'August 7, 2017',    slug: 'ai-mistakes' },
  { title: 'How AI Chatbots Improve Productivity for Teams',      date: 'October 25, 2019',  slug: 'ai-productivity-teams' },
];


export default function BlogPage() {
  return (
    <div className={s.page}>
      <Navbar />

      <div className={s.glowWrapper}>
        <svg width="1440" height="1460" viewBox="0 0 1440 1460" fill="none" xmlns="http://www.w3.org/2000/svg" className={s.svgGlow}>
          <g opacity="0.9" filter="url(#filter0_f_686_6682)">
            <ellipse cx="1080.92" cy="130.016" rx="1080.92" ry="130.016" transform="matrix(-0.817642 0.575727 0.575727 0.817642 1170.61 -401)" fill="#FC3B00"/>
          </g>
          <defs>
            <filter id="filter0_f_686_6682" x="-1025.36" y="-803.81" width="2774.04" height="2262.86" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
              <feFlood flood-opacity="0" result="BackgroundImageFix"/>
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
              <feGaussianBlur stdDeviation="250" result="effect1_foregroundBlur_686_6682"/>
            </filter>
          </defs>
        </svg>
      </div>

      <div className={s.content}>
        <section className={s.section}>
          <span className={s.sectionBadge}>Article List</span>
          <h1 className={s.sectionTitle}>Article Listing</h1>

          <Link to={`/blog/${featured.slug}`} className={s.featuredCard}>
            <BlogImg className={s.featuredImg} />
            <div className={s.featuredBody}>
              <div className={s.tagRow}>
                {featured.tags.map(t => <Tag key={t} label={t} />)}
              </div>
              <h2 className={s.featuredTitle}>{featured.title}</h2>
              <p className={s.featuredDesc}>{featured.desc}</p>
            </div>
          </Link>
        </section>

        <section className={s.section}>
          <span className={s.sectionBadge}>Article</span>
          <h2 className={s.sectionTitle}>Most Popular Post</h2>

          <div className={s.popularGrid}>
            <div className={s.postList}>
              {popularPosts.map((post, i) => (
                <Link key={i} to={`/blog/${post.slug}`} className={s.postCard}>
                  <BlogImg className={s.postImg} />
                  <div className={s.postBody}>
                    <div className={s.tagRow}>
                      {post.tags.map(t => <Tag key={t} label={t} />)}
                    </div>
                    <h3 className={s.postTitle}>{post.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
            
            <div className={s.relatedBox}>
              <h3 className={s.relatedTitle}>Related Post</h3>
              <div className={s.relatedList}>
                {relatedPosts.map((rp, i) => (
                  <Link key={i} to={`/blog/${rp.slug}`} className={s.relatedItem}>
                    <BlogImg className={s.relatedImg} />
                    <div className={s.relatedBody}>
                      <p className={s.relatedItemTitle}>{rp.title}</p>
                      <p className={s.relatedDate}>{rp.date}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

      </div>

      <CTASection />
      <Footer />
    </div>
  );
}
