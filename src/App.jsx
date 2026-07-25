import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/Landing/LandingPage';
import AboutPage   from './pages/About/AboutPage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import ContactPage  from './pages/Contact/ContactPage';
import PricingPage  from './pages/Pricing/PricingPage';
import BlogPage  from './pages/Blog/BlogPage';
import SingleBlogPage  from './pages/Blog/SingleBlog/SingleBlogPage';
import FAQPage        from './pages/FAQ/FAQPage';
import UseCasePage    from './pages/UseCase/UseCasePage';
import ErrorPage      from './pages/Error/ErrorPage';
import DashboardPage from './pages/Dashboard/Dashboard';

const Soon = ({ name }) => (
  <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:16, background:'#0B0B0B', color:'#fff', fontFamily:'Plus Jakarta Sans, sans-serif' }}>
    <h1 style={{ fontSize:32, fontWeight:700, margin:0 }}>{name}</h1>
    <p style={{ color:'#595959', margin:0 }}>Coming soon...</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"          element={<LandingPage />} />
        <Route path="/about"     element={<AboutPage />} />
        <Route path="/contact"   element={<ContactPage />} />
        <Route path="/pricing"   element={<PricingPage />} />
        <Route path="/blog"      element={<BlogPage />} />
        <Route path="/blog/:slug" element={<SingleBlogPage />} />
        <Route path="/faq"       element={<FAQPage />} />
        <Route path="/use-case"   element={<UseCasePage />} />
        <Route path="/login"     element={<LoginPage />} />
        <Route path="/register"  element={<RegisterPage />} />
        <Route path="error"          element={<ErrorPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}