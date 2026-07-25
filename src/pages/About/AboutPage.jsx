import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';

import dashboardImg from '../../assets/about.png';
import circleLogo from '../../assets/circle.png';
import vectorLogo from '../../assets/Vector.png';
import loremLogo from '../../assets/lorem.png';
import s from './AboutPage.module.css';

const stats = [
  { val: '20',     lbl: 'Year Experience' },
  { val: '296',    lbl: 'Business' },
  { val: '36',     lbl: 'Expert' },
  { val: '106 k+', lbl: 'Happy Client' },
];

const team = [
  { name: 'James\nArthur',    role: 'Sales Consultant' },
  { name: 'Floyd\nDrune',     role: 'Sales Consultant' },
  { name: 'Darrell\nSteward', role: 'Sales Consultant' },
  { name: 'Antom\nDarrell',   role: 'Sales Consultant' },
  { name: 'Michael\nJunior',  role: 'Sales Consultant' },
  { name: 'Edward\nRobins',   role: 'Sales Consultant' },
];

const partners = [
  { img: loremLogo, label: 'Logoipsum' },
  { img: circleLogo, label: 'Logoipsum' },
  { img: circleLogo, label: 'Logoipsum' },
  { img: circleLogo, label: 'Logoipsum' },
  { img: vectorLogo, label: 'Logoipsum' },
];

const InstagramIcon = ({ className }) => (
  <svg className={className} width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.06398 5.29729C6.08846 5.29729 5.29821 6.08782 5.29821 7.06305C5.29821 8.03852 6.08875 8.82881 7.06398 8.82881C8.03945 8.82881 8.82974 8.03828 8.82974 7.06305C8.82974 6.08759 8.03921 5.29729 7.06398 5.29729ZM7.06398 4.12012C8.68872 4.12012 10.0069 5.43685 10.0069 7.06305C10.0069 8.68785 8.69019 10.006 7.06398 10.006C5.43919 10.006 4.12104 8.68926 4.12104 7.06305C4.12104 5.43828 5.43776 4.12012 7.06398 4.12012ZM10.8898 3.97247C10.8898 4.37866 10.5597 4.70822 10.1541 4.70822C9.74788 4.70822 9.41833 4.37816 9.41833 3.97247C9.41833 3.56679 9.74835 3.23724 10.1541 3.23724C10.5592 3.23673 10.8898 3.56679 10.8898 3.97247ZM7.06398 2.35436C5.60752 2.35436 5.37013 2.35821 4.69272 2.38838C4.2312 2.41005 3.92183 2.47212 3.63438 2.58371C3.37893 2.68278 3.19466 2.80108 2.99833 2.99742C2.80124 3.19451 2.68315 3.37828 2.58448 3.63385C2.47263 3.92195 2.41057 4.23084 2.3893 4.69173C2.35884 5.34156 2.35527 5.56866 2.35527 7.06305C2.35527 8.51951 2.35913 8.75689 2.38929 9.43424C2.41097 9.89557 2.47312 10.2054 2.58445 10.4922C2.68378 10.748 2.80232 10.9327 2.99771 11.1281C3.19557 11.3257 3.37989 11.4441 3.63303 11.5418C3.92398 11.6543 4.23316 11.7165 4.69264 11.7377C5.34247 11.7682 5.56958 11.7717 7.06398 11.7717C8.52044 11.7717 8.75782 11.7679 9.43516 11.7377C9.8955 11.7161 10.2056 11.6538 10.4931 11.5426C10.7482 11.4435 10.9335 11.3245 11.129 11.1293C11.3269 10.9311 11.4451 10.7473 11.543 10.4935C11.6551 10.2036 11.7174 9.89404 11.7387 9.43441C11.7691 8.78455 11.7727 8.55742 11.7727 7.06305C11.7727 5.60661 11.7688 5.36923 11.7387 4.69186C11.717 4.2314 11.6547 3.92088 11.5433 3.63346C11.4445 3.37872 11.3258 3.19389 11.1296 2.99742C10.9322 2.80001 10.7489 2.68216 10.4931 2.58357C10.2053 2.47181 9.89591 2.40966 9.43528 2.38839C8.78548 2.35792 8.55835 2.35436 7.06398 2.35436ZM7.06398 1.17719C8.66294 1.17719 8.86259 1.18307 9.49043 1.2125C10.1167 1.24144 10.544 1.34052 10.9192 1.48619C11.3072 1.63579 11.6348 1.83787 11.962 2.16503C12.2886 2.49219 12.4908 2.82081 12.6408 3.20781C12.786 3.58255 12.8851 4.01025 12.9145 4.6366C12.9425 5.26443 12.9499 5.46406 12.9499 7.06305C12.9499 8.66207 12.944 8.86166 12.9145 9.4895C12.8856 10.1159 12.786 10.5431 12.6408 10.9183C12.4912 11.3063 12.2886 11.6339 11.962 11.9611C11.6348 12.2878 11.3057 12.4898 10.9192 12.6399C10.544 12.7851 10.1167 12.8842 9.49043 12.9136C8.86259 12.9416 8.66294 12.9489 7.06398 12.9489C5.46497 12.9489 5.26534 12.943 4.63752 12.9136C4.01116 12.8847 3.58444 12.7851 3.20873 12.6399C2.82124 12.4903 2.4931 12.2878 2.16594 11.9611C1.83879 11.6339 1.6372 11.3048 1.48711 10.9183C1.34143 10.5431 1.24285 10.1159 1.21342 9.4895C1.18546 8.86166 1.1781 8.66207 1.1781 7.06305C1.1781 5.46406 1.18399 5.26443 1.21342 4.6366C1.24235 4.00976 1.34143 3.58303 1.48711 3.20781C1.6367 2.82033 1.83879 2.49219 2.16594 2.16503C2.4931 1.83787 2.82173 1.63628 3.20873 1.48619C3.58395 1.34052 4.01068 1.24193 4.63752 1.2125C5.26534 1.18454 5.46497 1.17719 7.06398 1.17719Z" fill="currentColor"/>
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg className={className} width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_4222_860)">
      <path d="M4.70852 1.17719H0.588409L5.45064 7.66018L0.853244 12.9489H2.41302L6.1731 8.6234L9.41721 12.9489H13.5373L8.47059 6.1933L12.8311 1.17719H11.2713L7.74816 5.23007L4.70852 1.17719ZM10.0058 11.7717L2.94276 2.35436H4.11993L11.183 11.7717H10.0058Z" fill="currentColor"/>
    </g>
    <defs>
      <clipPath id="clip0_4222_860">
        <rect width="14.1261" height="14.1261" fill="white"/>
      </clipPath>
    </defs>
  </svg>
);

const CardPlaceholderIcon = ({ className }) => (
  <svg className={className} width="190" height="190" viewBox="0 0 190 190" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g opacity="0.2">
      <path d="M160.312 29.6875H29.6875C26.5381 29.6875 23.5176 30.9386 21.2906 33.1656C19.0636 35.3926 17.8125 38.4131 17.8125 41.5625V148.438C17.8125 151.587 19.0636 154.607 21.2906 156.834C23.5176 159.061 26.5381 160.312 29.6875 160.312H160.312C163.462 160.312 166.482 159.061 168.709 156.834C170.936 154.607 172.188 151.587 172.188 148.438V41.5625C172.188 38.4131 170.936 35.3926 168.709 33.1656C166.482 30.9386 163.462 29.6875 160.312 29.6875ZM160.312 41.5625V117.822L140.964 98.4809C139.861 97.3779 138.552 96.5029 137.111 95.906C135.67 95.309 134.126 95.0018 132.566 95.0018C131.006 95.0018 129.462 95.309 128.021 95.906C126.58 96.5029 125.271 97.3779 124.168 98.4809L109.324 113.325L76.668 80.6684C74.4412 78.4431 71.4219 77.193 68.2738 77.193C65.1257 77.193 62.1065 78.4431 59.8797 80.6684L29.6875 110.861V41.5625H160.312ZM29.6875 127.656L68.2812 89.0625L127.656 148.438H29.6875V127.656ZM160.312 148.438H144.452L117.733 121.719L132.577 106.875L160.312 134.618V148.438ZM106.875 74.2188C106.875 72.4573 107.397 70.7353 108.376 69.2707C109.355 67.8061 110.746 66.6645 112.373 65.9904C114 65.3164 115.791 65.14 117.519 65.4836C119.246 65.8273 120.833 66.6755 122.079 67.9211C123.324 69.1666 124.173 70.7536 124.516 72.4812C124.86 74.2089 124.684 75.9996 124.01 77.627C123.335 79.2544 122.194 80.6454 120.729 81.624C119.265 82.6027 117.543 83.125 115.781 83.125C113.419 83.125 111.154 82.1867 109.484 80.5164C107.813 78.8462 106.875 76.5808 106.875 74.2188Z" fill="#110E0D"/>
    </g>
  </svg>
);

export default function AboutPage() {
  return (
    <div className={s.page}>
      <Navbar />

      <section className={s.hero}>
        <div className={s.heroGlow} />
        <div className={s.heroInner}>
          <h1 className={s.heroTitle}>
            Unlock Limitless<br />
            Efficiency with AI Assistance
          </h1>
          <p className={s.heroSub}>
            This AI chatbot uses advanced natural language processing to understand your questions and generate human-like
            responses in real time. It learns from large datasets, allowing it to provide helpful answers.
          </p>
        </div>

        <div className={s.dashOuter}>
          <div className={`${s.sideBar} ${s.sideBarLeft}`} />
          <div className={s.dashBox}>
            <img src={dashboardImg} alt="Neurox Dashboard" className={s.dashImg} />
          </div>
          <div className={`${s.sideBar} ${s.sideBarRight}`} />
        </div>
      </section>

      <section className={s.partners}>
        <div className={s.sectionWrap}>
          <span className={s.badge}>Partners</span>
          <h2 className={s.sectionTitle}>Simple Practical Steps to Success</h2>
          <div className={s.partnerRow}>
            {partners.map((p, i) => (
              <div key={i} className={s.partnerItem}>
                <img src={p.img} alt={p.label} className={s.partnerImg} />
                <span className={s.partnerText}>{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.statsSection}>
        <div className={s.statsGlow} />
        <div className={s.statsWrap}>
          {stats.map((st, i) => (
            <div key={i} className={s.statItem}>
              <span className={s.statVal}>{st.val}</span>
              <span className={s.statLbl}>{st.lbl}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={s.teamSection}>
        <div className={s.sectionWrap}>
          <span className={s.badge}>Our Teams</span>
          <h2 className={s.sectionTitle}>Meet Our Teams</h2>
          <div className={s.teamGrid}>
            {team.map((m, i) => (
              <div key={i} className={s.teamCard}>
                
                <div className={s.teamCardTop}>
                  <div className={s.teamIcons}>
                    <div className={s.teamIconBox}>
                      <InstagramIcon className={s.socialImg} />
                    </div>
                    <div className={s.teamIconBox}>
                      <TwitterIcon className={s.socialImg} />
                    </div>
                  </div>
                  <span className={s.teamBadge}>{m.role}</span>
                </div>

                <div className={s.teamImgWrap}>
                  <CardPlaceholderIcon className={s.placeholderCenter} />
                </div>

                <h3 className={s.teamName}>{m.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}