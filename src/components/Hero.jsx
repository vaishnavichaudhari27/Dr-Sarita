import React from 'react';
import {
  Phone,
  Calendar,
  ArrowRight,
  Stethoscope,
  Baby,
  Sparkles,
  HeartPulse,
  Ribbon,
  Syringe,
  UserCheck,
  HeartHandshake,
  MapPin,
  Award,
} from 'lucide-react';
import doctorFramed from '../assets/images/dr-sarita-framed.jpg';

const HERO_SERVICES = [
  { icon: Baby, label: 'Infertility Treatment & Immunotherapy' },
  { icon: Sparkles, label: 'PCOD Treatment' },
  { icon: HeartPulse, label: 'Menopause Care' },
  { icon: Ribbon, label: 'Breast Care' },
  { icon: Syringe, label: "Children's Vaccination Centre" },
];

const HERO_STRIP_ITEMS = [
  { icon: Calendar, title: '37+ Years', sub: 'of Experience' },
  { icon: UserCheck, title: 'Senior', sub: 'Gynaecologist' },
  { icon: Baby, title: 'Infertility', sub: 'Specialist' },
  { icon: HeartHandshake, title: "Women's", sub: 'Healthcare' },
  { icon: MapPin, title: 'Located in', sub: 'Wagholi, Pune' },
];

export default function Hero() {
  return (
    <section id="home" className="hero-ref">
      <div className="container hero-ref__top">
        <div className="hero-ref__grid">
          <div className="hero-ref__content">
            <div className="hero-ref__eyebrow hero-stagger">
              <span className="hero-ref__eyebrow-line" />
              <span>WAGHOLI, PUNE &bull; WOMEN&apos;S HEALTHCARE</span>
              <span className="hero-ref__eyebrow-line" />
            </div>

            <h1 className="hero-ref__title hero-stagger">
              Expert Women&apos;s Healthcare, Guided by{' '}
              <span className="hero-ref__title-accent">37 Years</span> of Experience.
            </h1>

            <p className="hero-ref__desc hero-stagger">
              Welcome to Dr. Sarita&apos;s Gynae Clinic, Wagholi, Pune. Under the guidance
              of Dr. Sarita Narayan, we provide women&apos;s healthcare services with
              experience, compassion and personalised attention.
            </p>

            <div className="hero-ref__doctor-card hero-stagger">
              <div className="hero-ref__doctor-icon">
                <Stethoscope size={26} />
              </div>
              <div className="hero-ref__doctor-meta">
                <div className="hero-ref__doctor-name">Dr. Sarita Narayan</div>
                <div className="hero-ref__doctor-qual">M.B.B.S., DGO</div>
                <div className="hero-ref__doctor-role">
                  Senior Gynaecologist &amp; Consultant Gynaecologist and Infertility Specialist
                </div>
              </div>
              <div className="hero-ref__exp-badge">
                <Award size={20} className="hero-ref__exp-icon" />
                <strong>37+</strong>
                <span>Years of<br />Experience</span>
              </div>
            </div>

            <div className="hero-ref__actions hero-stagger">
              <a href="#appointment" className="btn btn-primary hero-ref__btn-primary">
                <Calendar size={17} />
                <span>Book an Appointment</span>
                <ArrowRight size={16} />
              </a>
              <a href="tel:+919167070848" className="btn btn-outline hero-ref__btn-call">
                <Phone size={17} />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          <div className="hero-ref__media">
            <img
              src={doctorFramed}
              alt="Dr. Sarita Narayan, Senior Gynaecologist and Infertility Specialist in Wagholi, Pune"
              className="hero-ref__photo"
            />
          </div>
        </div>

        {/* Service Highlight Bar */}
        <div className="hero-ref__services-bar hero-stagger">
          {HERO_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <a key={item.label} href="#services" className="hero-ref__service-item">
                <Icon size={24} className="hero-ref__service-icon" strokeWidth={1.75} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>

      {/* Bottom Burgundy Experience Strip */}
      <div className="hero-ref__strip">
        <div className="container hero-ref__strip-grid">
          {HERO_STRIP_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="hero-ref__strip-item">
                <Icon size={26} className="hero-ref__strip-icon" strokeWidth={1.75} />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.sub}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
