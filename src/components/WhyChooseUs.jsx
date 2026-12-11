import React from 'react';
import {
  Award,
  UserCheck,
  Baby,
  HeartHandshake,
  ShieldPlus,
  MapPin,
} from 'lucide-react';

const REASONS = [
  {
    icon: Award,
    title: '37 Years of Clinical Experience',
    desc: 'Nearly four decades of proven expertise in diagnosing and treating complex gynaecological conditions.',
  },
  {
    icon: UserCheck,
    title: 'Senior Gynaecologist',
    desc: 'Consult directly with Dr. Sarita Narayan (M.B.B.S., DGO) for dependable, senior-level medical guidance.',
  },
  {
    icon: Baby,
    title: 'Infertility Specialist',
    desc: 'Focused fertility evaluation, personalised care, and immunotherapy support for aspiring parents.',
  },
  {
    icon: HeartHandshake,
    title: 'Personalised Patient Attention',
    desc: 'Compassionate, unhurried consultations where every question is heard and answered with care.',
  },
  {
    icon: ShieldPlus,
    title: "Comprehensive Women's Healthcare",
    desc: 'From PCOD and infertility to menopause care, breast care, and children’s vaccination under one roof.',
  },
  {
    icon: MapPin,
    title: 'Convenient Wagholi Location',
    desc: 'Easily accessible at Wagholi Aarambh Commercial, IVY Estate, Opp. IVY Botanica, Nagar Road, Pune.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="why section">
      <div className="container">
        <div className="why__header reveal-up">
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 className="section-title">Care Built on Experience, Trust &amp; Empathy</h2>
          <p className="section-subtitle">
            Women and families across Wagholi and Pune trust Dr. Sarita&apos;s Gynae Clinic
            for ethical, attentive, and experienced medical care.
          </p>
        </div>

        <div className="why__grid">
          {REASONS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="why-card">
                <div className="why-card__header">
                  <div className="why-card__icon">
                    <Icon size={22} />
                  </div>
                  <span className="why-card__num">0{index + 1}</span>
                </div>
                <h3 className="why-card__title">{item.title}</h3>
                <p className="why-card__desc">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
