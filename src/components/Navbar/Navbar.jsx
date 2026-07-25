import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import s from './Navbar.module.css';
import logoImg from '../../assets/Logo-Neurox.png';

const links = [
  { label: 'Home',     to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Pricing',  to: '/pricing' },
  { label: 'Blog',     to: '/blog' },
  { label: 'FAQ',      to: '/faq' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [loc]);

  return (
    <nav className={`${s.nav} ${scrolled ? s.scrolled : ''}`}>
      <div className={s.inner}>
        <Link to="/" className={s.logo}>
          <img src={logoImg} alt="Neurox Logo" className={s.logoIcon} />
          <span className={s.logoText}>Neurox</span>
        </Link>

        <div className={s.pillWrap}>
          <ul className={s.pill}>
            {links.map(l => (
              <li key={l.to}>
                <Link 
                  to={l.to} 
                  className={`${s.pillLink} ${loc.pathname === l.to ? s.pillActive : ''}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.right}>
          <Link to="/register" className={s.cta}>Get Started</Link>
        </div>
        <button className={s.burger} onClick={() => setOpen(!open)}>
          <span className={open ? s.b1o : s.b}/>
          <span className={open ? s.b2o : s.b}/>
          <span className={open ? s.b3o : s.b}/>
        </button>
      </div>

      {open && (
        <div className={s.mobileMenu}>
          {links.map(l => (
            <Link key={l.to} to={l.to} className={s.mobileLink}>
              {l.label}
            </Link>
          ))}
          <div className={s.mobileActions}>
            <Link to="/register" className={s.mobileCta}>Get Started</Link>
          </div>
        </div>
      )}
    </nav>
  );
}