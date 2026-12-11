import React from 'react';
import { Award, Users, HeartPulse, MapPin } from 'lucide-react';

const STATS = [
  {
    icon: Award,
    value: '37 Years',
    label: 'Clinical Experience',
    detail: 'Nearly four decades of dedicated women’s healthcare',
  },
  {
    icon: Users,
    value: 'Personalised',
    label: 'Patient Attention',
    detail: 'Unhurried consultations focused on your comfort',
  },
  {
    icon: HeartPulse,
    value: '5 Core',
    label: 'Specialised Services',
    detail: 'Infertility, PCOD, Menopause, Breast Care & Vaccination',
  },
  {
    icon: MapPin,
    value: 'Wagholi',
    label: 'Pune, Maharashtra',
    detail: 'Conveniently located at Aarambh Commercial, IVY Estate',
  },
];

export default function Experience() {
  return (
    <section className="experience">
      <div className="container">
        <div className="experience__banner reveal-up">
          <div className="experience__lead">
            <span className="experience__eyebrow">Experience Highlight</span>
            <h2 className="experience__title">
              37 Years of Trusted Gynaecological &amp; Infertility Care
            </h2>
            <p className="experience__desc">
              Decades of clinical wisdom combined with a gentle, patient-first approach—helping
              women and families in Wagholi, Pune make confident healthcare decisions.
            </p>
          </div>

          <div className="experience__grid">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="experience__card">
                  <div className="experience__icon">
                    <Icon size={22} />
                  </div>
                  <div className="experience__value">{stat.value}</div>
                  <div className="experience__label">{stat.label}</div>
                  <p className="experience__detail">{stat.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
