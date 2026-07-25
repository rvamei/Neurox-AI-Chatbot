import { useNavigate } from 'react-router-dom';
import s from './ProductivitySection.module.css';

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const topCards = [
  { 
    icon: (
      <svg width="64" height="64" viewBox="0 0 86 86" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M41.7819 14.5569C40.7355 14.5569 39.573 14.6729 38.5265 14.7895L34.69 7.81404C34.3414 7.34882 33.7601 7.11622 33.1789 7.34882L22.7156 11.534C22.1343 11.7666 21.9017 12.3478 22.0177 12.9291L24.2267 20.6023C22.483 21.9974 20.8552 23.6251 19.4602 25.3688L11.7875 23.1599C11.2063 23.0438 10.6251 23.2759 10.3925 23.8577L6.09125 34.2045C5.85865 34.7858 6.09125 35.367 6.55648 35.7156L13.5319 39.6682C13.2993 41.8771 13.2993 44.2021 13.5319 46.4109L6.55648 50.2475C6.09125 50.5961 5.85865 51.1773 6.09125 51.7585L10.3925 62.1054C10.6251 62.6866 11.2063 62.9192 11.7875 62.8032L19.4608 60.7103C20.8559 62.454 22.4836 64.0818 24.2273 65.4768L22.0183 73.1501C21.9023 73.7313 22.1343 74.3125 22.7162 74.5451L33.063 78.8463C33.179 78.8463 33.4116 78.9623 33.5282 78.9623C33.8769 78.9623 34.3421 78.7298 34.5747 78.3811L38.5273 71.4057C39.6897 71.5217 40.8523 71.6383 41.8987 71.6383C42.5965 71.6383 43.0612 71.0571 43.0612 70.4758L43.0606 15.7185C42.9446 15.0213 42.4794 14.5561 41.7821 14.5561L41.7819 14.5569ZM40.6189 61.2926C31.0859 60.5948 23.4137 52.6896 23.4137 42.9239C23.4137 33.1583 30.9703 25.2528 40.6204 24.6725L40.6189 61.2926Z" fill="url(#paint0_linear_productivity_data)"/>
        <path d="M75.9607 41.9929C78.4022 41.9929 80.3786 40.0165 80.3786 37.459C80.3786 34.9014 78.4022 32.925 75.9607 32.925C73.7518 32.925 71.8914 34.5528 71.5428 36.7616H45.2683V39.0866H71.7743C72.4721 40.8302 74.0999 41.9927 75.9595 41.9927L75.9607 41.9929Z" fill="url(#paint1_linear_productivity_data)"/>
        <path d="M62.7077 21.8806V15.8351C64.568 15.3699 65.9631 13.6262 65.9631 11.5339C65.9631 9.09243 63.9867 7 61.5452 7C59.1037 7 57.1273 9.09227 57.1273 11.5339C57.1273 13.6268 58.5224 15.3705 60.3827 15.8351V20.7181H45.2695V23.0431H61.5457C62.2429 23.0431 62.7081 22.5785 62.7081 21.8806L62.7077 21.8806Z" fill="url(#paint2_linear_productivity_data)"/>
        <path d="M62.7076 70.0112V63.9657C62.7076 63.3844 62.2424 62.8032 61.5452 62.8032H45.269V65.1282H60.3822V70.0112C58.5219 70.5924 57.1268 72.3362 57.1268 74.4291C57.1268 76.8706 59.1032 78.963 61.5447 78.963C63.9862 78.963 65.9626 76.9866 65.9626 74.4291C65.962 72.2201 64.5669 70.4759 62.7072 70.0112L62.7076 70.0112Z" fill="url(#paint3_linear_productivity_data)"/>
        <path d="M66.7771 30.7171L72.4733 23.7417C72.9386 23.9743 73.5198 24.0903 74.1011 24.0903C76.5426 24.0903 78.519 22.1139 78.519 19.5564C78.519 16.9988 76.5426 15.0225 74.1017 15.0225C71.6602 15.0225 69.6839 17.1153 69.6839 19.5564C69.6839 20.6028 70.0325 21.5328 70.6137 22.3465L65.2661 28.8566H45.2693V31.1816H65.8463C66.1949 31.1816 66.5435 30.9496 66.7762 30.717L66.7771 30.7171Z" fill="url(#paint4_linear_productivity_data)"/>
        <path d="M74.1012 61.874C73.52 61.874 72.9388 61.99 72.4735 62.2226L66.7772 55.2472C66.5446 55.0146 66.196 54.782 65.8473 54.782H45.2688V57.107H65.2656L70.4973 63.6171C69.9161 64.431 69.5675 65.3608 69.5675 66.4072C69.5675 68.8487 71.5438 70.9411 73.9853 70.9411C76.4268 70.9411 78.4032 68.9648 78.4032 66.4072C78.5186 63.8503 76.5423 61.8739 74.1014 61.8739L74.1012 61.874Z" fill="url(#paint5_linear_productivity_data)"/>
        <path d="M75.9608 43.8544C74.1005 43.8544 72.4728 45.0169 71.8915 46.6445H45.2698V48.9695H71.5443C71.8929 51.1784 73.7532 52.806 75.9622 52.806C78.4036 52.806 80.38 50.8297 80.38 48.2721C80.38 45.7146 78.4036 43.8542 75.9622 43.8542L75.9608 43.8544Z" fill="url(#paint6_linear_productivity_data)"/>
        <defs>
          <linearGradient id="paint0_linear_productivity_data" x1="13.2101" y1="3.60708" x2="60.4681" y2="52.2066" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
          <linearGradient id="paint1_linear_productivity_data" x1="52.0988" y1="32.4634" x2="53.6252" y2="44.2225" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
          <linearGradient id="paint2_linear_productivity_data" x1="49.2954" y1="6.18325" x2="56.4518" y2="24.5499" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
          <linearGradient id="paint3_linear_productivity_data" x1="49.2949" y1="61.9805" x2="56.5418" y2="80.4452" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
          <linearGradient id="paint4_linear_productivity_data" x1="51.7379" y1="14.1998" x2="56.6495" y2="34.3083" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
          <linearGradient id="paint5_linear_productivity_data" x1="51.7159" y1="53.9593" x2="56.642" y2="74.0602" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
          <linearGradient id="paint6_linear_productivity_data" x1="52.1003" y1="43.3985" x2="53.5885" y2="55.012" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
        </defs>
      </svg>
    ),
    title: 'Data Insights',   
    desc: 'Analyze vast data with speed and accuracy, uncovering insights that drive smarter business decisions.' 
  },
  { 
    icon: (
      <svg width="64" height="64" viewBox="0 0 86 86" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M64.0192 40.1051V27.9766C64.0192 16.6244 54.9369 7.13943 43.5049 6.98337C31.9174 6.8275 22.3641 16.1582 22.3641 27.6649V40.1051H18.7616C16.5687 40.1051 14.6899 41.9709 14.6899 44.1483V74.9382C14.6899 77.1158 16.5689 78.9814 18.7616 78.9814H67.6183C69.8111 78.9814 71.6899 77.1156 71.6899 74.9382V44.1483C71.6899 41.9707 69.811 40.1051 67.6183 40.1051H64.0192ZM46.0098 59.2323V65.2976C46.0098 66.8532 44.7572 68.097 43.1907 68.097C41.6241 68.097 40.3715 66.8532 40.3715 65.2976V59.2323C39.2758 58.4545 38.6495 57.2106 38.6495 55.655C38.6495 53.1673 40.6854 51.1456 43.1907 51.1456C45.6959 51.1456 47.7318 53.1673 47.7318 55.655C47.7333 57.0548 47.107 58.2986 46.0098 59.2323ZM30.1935 40.1051V27.6649C30.1935 20.512 35.987 14.7585 43.1906 14.7585C50.3938 14.7585 56.1878 20.5116 56.1878 27.6649V40.1051H30.1935Z" fill="url(#paint0_linear_productivity_ai)"/>
        <defs>
          <linearGradient id="paint0_linear_productivity_ai" x1="25.779" y1="3.31593" x2="68.7389" y2="70.9851" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
        </defs>
      </svg>
    ), 
    title: 'AI Security',      
    desc: 'Protect data with AI security, ensuring compliance, safeguarding privacy, and building trusted client relationships.' 
  },
  { 
    icon: (
      <svg width="64" height="64" viewBox="0 0 86 86" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M43.1899 78.9814C63.05 78.9814 79.1899 62.8412 79.1899 42.9814C79.1899 23.1214 63.0497 6.98145 43.1899 6.98145C23.3299 6.98145 7.18994 23.1217 7.18994 42.9814C7.18994 62.8415 23.3302 78.9814 43.1899 78.9814ZM43.1899 72.9812C26.6293 72.9812 13.1899 59.5411 13.1899 42.9812C13.1899 26.4213 26.63 12.9812 43.1899 12.9812C59.7498 12.9812 73.1899 26.4213 73.1899 42.9812C73.1899 59.5411 59.7498 72.9812 43.1899 72.9812ZM43.1899 78.9814C52.31 78.9814 59.6901 62.8412 59.6901 42.9814C59.6901 23.1214 52.31 6.98145 43.1899 6.98145C34.0699 6.98145 26.6898 23.1217 26.6898 42.9814C26.6898 62.8415 34.0699 78.9814 43.1899 78.9814ZM10.1888 45.9803H76.1887V39.98H10.1888V45.9803ZM43.1899 72.9814C37.37 72.9814 32.6901 59.5413 32.6901 42.9814C32.6901 26.4215 37.37 12.9812 43.1899 12.9812C49.0099 12.9812 53.6898 26.4215 53.6898 42.9814C53.6898 59.5413 49.0099 72.9814 43.1899 72.9814Z" fill="url(#paint0_linear_productivity_natural)"/>
        <defs>
          <linearGradient id="paint0_linear_productivity_natural" x1="21.1972" y1="3.31593" x2="59.2918" y2="79.1123" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
        </defs>
      </svg>
    ), 
    title: 'Natural Language', 
    desc: 'Understand and respond to language, improving communication and experience, making AI seamless.' 
  },
];

export default function ProductivitySection() {
  const navigate = useNavigate();
  return (
    <section className={s.section}>
      <div className={s.container}>

        <div className={s.badgeRow}>
          <span className={s.badge}>AI Technology</span>
        </div>

        <div className={s.topCards}>
          {topCards.map((card, i) => (
            <div key={i} className={s.topCard}>
              <div className={s.topCardHead}>
                <div className={s.iconBox}>
                   {card.icon}
                </div>
                <button className={s.arrowWhite}><ArrowRight /></button>
              </div>
              <div className={s.topCardFoot}>
                <h3 className={s.topCardTitle}>{card.title}</h3>
                <p className={s.topCardDesc}>{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={s.bottom}>
          <div className={s.bottomLeft}>
            <h2 className={s.heading}>Powerful Next Gen<br />AI Productivity Tools</h2>
            <button className={s.readBtn} onClick={() => navigate('/use-case')}>Read More</button>
          </div>

          <div className={s.featCard}>
            <div className={s.featTop}>
              <div className={s.iconBox} style={{ width: '80px', height: '80px' }}>
                <svg width="80" height="80" viewBox="-1 -1 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15 66C13.3431 66 12 64.6569 12 63C12 61.3431 13.3431 60 15 60C16.6569 60 18 61.3431 18 63C18 64.6569 16.6569 66 15 66Z" fill="url(#paint0_linear_productivity_spark)"/>
                  <path d="M51 6C49.3431 6 48 4.65685 48 3C48 1.34315 49.3431 -7.24234e-08 51 0C52.6569 7.24234e-08 54 1.34315 54 3C54 4.65685 52.6569 6 51 6Z" fill="url(#paint1_linear_productivity_spark)"/>
                  <path d="M63 18C61.3431 18 60 16.6569 60 15C60 13.3431 61.3431 12 63 12C64.6569 12 66 13.3431 66 15C66 16.6569 64.6569 18 63 18Z" fill="url(#paint2_linear_productivity_spark)"/>
                  <path d="M29.0843 12.0797C30.08 7.97344 35.92 7.97343 36.9157 12.0797L39.6555 23.3783C40.011 24.8444 41.1556 25.989 42.6217 26.3445L53.9203 29.0843C58.0266 30.08 58.0266 35.92 53.9203 36.9157L42.6217 39.6555C41.1556 40.011 40.011 41.1556 39.6555 42.6217L36.9157 53.9203C35.92 58.0266 30.08 58.0266 29.0843 53.9203L26.3445 42.6217C25.989 41.1556 24.8444 40.011 23.3783 39.6555L12.0797 36.9157C7.97344 35.92 7.97344 30.08 12.0797 29.0843L23.3783 26.3445C24.8444 25.989 25.989 24.8444 26.3445 23.3783L29.0843 12.0797Z" fill="url(#paint3_linear_productivity_spark)"/>
                  <path fillRule="evenodd" clipRule="evenodd" d="M63.9441 41.986C65.3412 42.5075 66.051 44.0627 65.5296 45.4597C62.152 54.509 55.1404 61.7779 46.2685 65.4907C44.893 66.0664 43.3112 65.4179 42.7355 64.0423C42.1599 62.6668 42.8083 61.085 44.1839 60.5093C51.6823 57.3713 57.6156 51.2203 60.4705 43.5715C60.9919 42.1744 62.5471 41.4646 63.9441 41.986Z" fill="url(#paint4_linear_productivity_spark)"/>
                  <path fillRule="evenodd" clipRule="evenodd" d="M24.0623 2.05391C24.5848 3.45054 23.8762 5.00631 22.4796 5.52882C14.7886 8.40617 8.61218 14.4087 5.49754 21.9919C4.931 23.3713 3.35355 24.0302 1.97419 23.4637C0.594837 22.8971 -0.0640807 21.3197 0.502457 19.9403C4.18602 10.9719 11.4839 3.87699 20.5874 0.471181C21.984 -0.0513278 23.5398 0.657286 24.0623 2.05391Z" fill="url(#paint5_linear_productivity_spark)"/>
                  <path d="M3 54C1.34315 54 -7.24234e-08 52.6569 0 51C7.24234e-08 49.3431 1.34315 48 3 48C4.65685 48 6 49.3431 6 51C6 52.6569 4.65685 54 3 54Z" fill="url(#paint6_linear_productivity_spark)"/>
                  <defs>
                    <linearGradient id="paint0_linear_productivity_spark" x1="12.84" y1="-3.36006" x2="47.76" y2="66.1199" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
                    <linearGradient id="paint1_linear_productivity_spark" x1="12.84" y1="-3.36006" x2="47.76" y2="66.1199" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
                    <linearGradient id="paint2_linear_productivity_spark" x1="12.84" y1="-3.36006" x2="47.76" y2="66.1199" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
                    <linearGradient id="paint3_linear_productivity_spark" x1="12.84" y1="-3.36006" x2="47.76" y2="66.1199" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
                    <linearGradient id="paint4_linear_productivity_spark" x1="12.84" y1="-3.36006" x2="47.76" y2="66.1199" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
                    <linearGradient id="paint5_linear_productivity_spark" x1="12.84" y1="-3.36006" x2="47.76" y2="66.1199" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
                    <linearGradient id="paint6_linear_productivity_spark" x1="12.84" y1="-3.36006" x2="47.76" y2="66.1199" gradientUnits="userSpaceOnUse"><stop stopColor="#04051B"/><stop offset="1" stopColor="#EBECFA"/></linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            <div className={s.featFoot}>
              <div>
                <h3 className={s.featTitle}>Predictive Intelligence</h3>
                <p className={s.featDesc}>Drive future growth with predictive intelligence, forecasting trends, optimizing operations, and staying ahead of the competition.</p>
              </div>
              <button className={s.arrowCircle} onClick={() => navigate('/use-case')}><ArrowRight /></button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}