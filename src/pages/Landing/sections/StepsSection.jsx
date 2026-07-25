import s from './StepsSection.module.css';
import circleLogo from '../../../assets/circle.png'; 
import vectorLogo from '../../../assets/Vector.png'; 
import loremLogo from '../../../assets/lorem.png'; 

const partners = [
  { name: 'Logoipsum', img: loremLogo },
  { name: 'Logoipsum', img: circleLogo },
  { name: 'Logoipsum', img: circleLogo },
  { name: 'Logoipsum', img: circleLogo },
  { name: 'Logoipsum', img: vectorLogo },
];

export default function StepsSection() {
  return (
    <section className={s.section}>
      <div className={s.inner}>
        <div className={s.pill}>Partners</div>
        
        <h2 className={s.title}>Simple Practical Steps to Success</h2>
        
        <div className={s.row}>
          {partners.map((p, i) => (
            <div key={i} className={s.partner}>
              <img src={p.img} alt={p.name} className={s.logoImg} />
              <span className={s.partnerName}>{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}