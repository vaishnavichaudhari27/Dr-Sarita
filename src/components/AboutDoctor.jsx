import React from 'react';
import { GraduationCap, HeartHandshake, Stethoscope } from 'lucide-react';
import doctorAboutPhoto from '../assets/images/dr-sarita-about.jpg';

export default function AboutDoctor() {
  return (
    <section id="about" className="about section">
      <div className="container about__grid">
        <div className="about__media reveal-image">
          <div className="about__frame">
            <div className="about__frame-border" aria-hidden="true" />
            <img
              src={doctorAboutPhoto}
              alt="Dr. Sarita Narayan - M.B.B.S., DGO, Senior Gynaecologist in her clinic"
              className="about__photo"
            />
            <div className="about__exp-tag">
              <span className="about__exp-num">37</span>
              <span className="about__exp-text">Years of<br />Excellence</span>
            </div>
          </div>
        </div>

        <div className="about__content reveal-up">
          <span className="section-eyebrow">About Doctor</span>
          <h2 className="section-title about__name-gradient">Dr. Sarita Narayan</h2>
          <p className="about__credentials">
            M.B.B.S., DGO &bull; Senior Gynaecologist &amp; Consultant Gynaecologist and Infertility Specialist
          </p>

          <p className="about__text">
            With <strong>37 years of dedicated clinical experience</strong> in women&apos;s
            healthcare, Dr. Sarita Narayan is a trusted name for compassionate,
            evidence-based gynaecological and infertility care in Wagholi, Pune.
          </p>
          <p className="about__text">
            Every woman&apos;s health journey is unique. At Dr. Sarita&apos;s Gynae Clinic,
            patients receive unhurried consultations, clear medical guidance, and
            personalised treatment plans tailored to each stage of life—from
            adolescence and fertility to motherhood and menopause.
          </p>

          <div className="about__highlights">
            <div className="about__highlight-item">
              <div className="about__highlight-icon">
                <GraduationCap size={20} />
              </div>
              <div>
                <h4>M.B.B.S., DGO</h4>
                <p>Qualified &amp; seasoned specialist in obstetrics and gynaecology</p>
              </div>
            </div>

            <div className="about__highlight-item">
              <div className="about__highlight-icon">
                <Stethoscope size={20} />
              </div>
              <div>
                <h4>37 Years Clinical Experience</h4>
                <p>Decades of hands-on expertise across complex gynaecological cases</p>
              </div>
            </div>

            <div className="about__highlight-item">
              <div className="about__highlight-icon">
                <HeartHandshake size={20} />
              </div>
              <div>
                <h4>Compassionate, Personalised Care</h4>
                <p>Dedicated one-on-one attention in a warm, welcoming clinic</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
