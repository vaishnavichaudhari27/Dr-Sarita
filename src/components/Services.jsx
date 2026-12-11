import React from 'react';
import { Baby, Sparkles, Flower2, HeartHandshake, Syringe, ArrowRight } from 'lucide-react';

const SERVICES = [
  {
    icon: Baby,
    title: 'Infertility Treatment & Immunotherapy',
    description:
      'Comprehensive fertility evaluation, personalised treatment protocols, and specialised immunotherapy support to help couples on their path to parenthood.',
    tag: 'Fertility Care',
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80',
    alt: 'Infertility treatment and fertility consultation',
  },
  {
    icon: Sparkles,
    title: 'PCOD Treatment',
    description:
      'Holistic diagnosis and long-term management of Polycystic Ovarian Disease—addressing hormonal balance, menstrual regularity, and metabolic health.',
    tag: 'Hormonal Health',
    image:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
    alt: 'PCOD diagnosis and women hormonal health care',
  },
  {
    icon: Flower2,
    title: 'Menopause Care',
    description:
      'Compassionate guidance through perimenopause and menopause, helping manage symptoms, bone health, and overall well-being with confidence.',
    tag: 'Midlife Wellness',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    alt: 'Menopause care and midlife women wellness consultation',
  },
  {
    icon: HeartHandshake,
    title: 'Breast Care',
    description:
      'Attentive clinical breast examinations, preventive screening guidance, and evaluation of breast health concerns in a supportive environment.',
    tag: 'Preventive Care',
    image:
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80',
    alt: 'Breast care and preventive women health screening',
  },
  {
    icon: Syringe,
    title: "Children's Vaccination Centre",
    description:
      'Safe, timely, and well-guided childhood immunisation services to protect your little ones at every milestone.',
    tag: 'Immunisation',
    image:
      'https://images.unsplash.com/photo-1632053002928-1919605ee6f7?auto=format&fit=crop&w=800&q=80',
    alt: 'Children vaccination and paediatric immunisation centre',
  },
];

export default function Services() {
  return (
    <section id="services" className="services section">
      <div className="container">
        <div className="services__header reveal-up">
          <span className="section-eyebrow">Our Services</span>
          <h2 className="section-title">Comprehensive Women&apos;s &amp; Family Healthcare</h2>
          <p className="section-subtitle">
            Specialised medical care tailored to every stage of a woman&apos;s life,
            delivered with 37 years of clinical expertise in Wagholi, Pune.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="service-card">
                <div className="service-card__media">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="service-card__img"
                    loading="lazy"
                  />
                  <span className="service-card__tag">{service.tag}</span>
                  <div className="service-card__icon">
                    <Icon size={22} />
                  </div>
                </div>

                <div className="service-card__body">
                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">{service.description}</p>
                  <a href="#appointment" className="service-card__link">
                    <span>Book Consultation</span>
                    <ArrowRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
