import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import s from './RegisterPage.module.css';
import logoImg from '../../assets/Logo-Neurox.png';

export default function RegisterPage() {
  const [showPwd, setShowPwd] = useState(false);

  return (
    <div className={s.page}>
      <div className={s.container}>

        <div className={s.leftSide}>
          <div className={s.formBox}>
            <h1 className={s.welcomeText}>Get Started with Us</h1>
            <p className={s.welcomeSub}>Please login your account</p>

            <form className={s.form} onSubmit={(e) => e.preventDefault()}>
              <div className={s.row}>
                <div className={s.inputGroup}>
                  <label>First Name</label>
                  <input type="text" placeholder="Last Name" className={s.input} />
                </div>
                <div className={s.inputGroup}>
                  <label>name</label>
                  <input type="text" placeholder="Name" className={s.input} />
                </div>
              </div>

              <div className={s.inputGroup}>
                <label>Email</label>
                <input type="email" placeholder="Email" className={s.input} />
              </div>

              <div className={s.inputGroup}>
                <label>Password</label>
                <div className={s.passwordWrapper}>
                  <input 
                    type={showPwd ? "text" : "password"} 
                    placeholder="admin111" 
                    className={s.input}
                  />
                  <button 
                    type="button" 
                    className={s.eyeIcon}
                    onClick={() => setShowPwd(!showPwd)}
                  >
                    {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className={s.forgotWrapper}>
                <Link to="#" className={s.forgotLink}>Forgot Password</Link>
              </div>

              <button type="submit" className={s.signInBtn}>Sign in</button>

              <div className={s.divider}>
                <span>OR</span>
              </div>

              <button type="button" className={s.googleBtn}>
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13 10.6362V15.6708H19.9963C19.6891 17.2899 18.7672 18.6608 17.3845 19.5826L21.6036 22.8563C24.0617 20.5873 25.4799 17.2545 25.4799 13.2955C25.4799 12.3736 25.3972 11.4872 25.2435 10.6364L13 10.6362Z" fill="#007BFF"/>
                  <path d="M5.71433 15.4744L4.76277 16.2028L1.39453 18.8264C3.53362 23.0691 7.91784 26 12.9996 26C16.5095 26 19.4522 24.8418 21.6032 22.8564L17.3841 19.5828C16.2259 20.3627 14.7486 20.8355 12.9996 20.8355C9.61963 20.8355 6.7479 18.5546 5.71964 15.4819L5.71433 15.4744Z" fill="#34A853"/>
                  <path d="M1.39444 7.17358C0.508129 8.9226 0 10.8963 0 12.9999C0 15.1035 0.508129 17.0771 1.39444 18.8262C1.39444 18.8379 5.71997 15.4698 5.71997 15.4698C5.45997 14.6898 5.30629 13.8626 5.30629 12.9997C5.30629 12.1369 5.45997 11.3097 5.71997 10.5297L1.39444 7.17358Z" fill="#FBBC05"/>
                  <path d="M12.9999 5.17636C14.9145 5.17636 16.6162 5.83816 17.9753 7.11454L21.698 3.39186C19.4407 1.28826 16.5099 0 12.9999 0C7.9181 0 3.53362 2.91909 1.39453 7.17364L5.71993 10.53C6.74805 7.45725 9.6199 5.17636 12.9999 5.17636Z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>

              <p className={s.signupText}>
                Already have an Account!? <Link to="/login">Sign-In</Link>
              </p>
            </form>
          </div>
        </div>

        <div className={s.rightSide}>
          <div className={s.gradientCard}>
            <div className={s.cardContent}>
              <div className={s.cardLogo}>
                <img src={logoImg} alt="Neurox" />
                <span>Neurox</span>
              </div>
              <h2 className={s.cardTitle}>Sign Up to <br /> Your Account</h2>
              <p className={s.cardSub}>
                Whether you're just starting or scaling your affiliate empire, 
                choose the plan that fits your business best. Simple pricing, no hidden fees.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}