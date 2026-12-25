import React from 'react';
import { Phone, MapPin, MessageCircle } from 'lucide-react';
import clinicLogo from '../assets/logo/clinic-logo.jpg';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img
            src={clinicLogo}
            alt="Dr. Sarita's Gynae Clinic Logo"
            className="footer__logo"
          />
          <h3 className="footer__clinic-name">Dr. Sarita&apos;s Gynae Clinic</h3>
          <p className="footer__tagline">
            Expert Women&apos;s Healthcare, Guided by 37 Years of Experience in Wagholi,
            Pune.
          </p>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Quick Links</h4>
          <ul className="footer__list">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Doctor</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#why-choose-us">Why Choose Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Our Services</h4>
          <ul className="footer__list">
            <li><a href="#services">Infertility Treatment &amp; Immunotherapy</a></li>
            <li><a href="#services">PCOD Treatment</a></li>
            <li><a href="#services">Menopause Care</a></li>
            <li><a href="#services">Breast Care</a></li>
            <li><a href="#services">Children&apos;s Vaccination Centre</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4 className="footer__heading">Contact Info</h4>
          <ul className="footer__contact-list">
            <li>
              <Phone size={16} />
              <a href="tel:+9188052 12929">88052 12929</a>/
              <a href="tel:+919167070848">91670 70848 /</a>
            </li>
            <li>
              <MessageCircle size={16} />
             

              <a
                href="https://wa.me/8805212929"
                target="_blank"
                rel="noopener noreferrer"
              >
               WhatsApp: +91 88052 12929
              </a>/

               <a
                href="https://wa.me/ 9167070848"
                target="_blank"
                rel="noopener noreferrer"
              >
                +91 91670 70848
              </a>
            </li>
            <li>
              <MapPin size={16} />
              <span>
                Office No. 101, Wagholi Aarambh Commercial, IVY Estate, Opp. IVY Botanica,
                Nagar Road, Wagholi, Pune, Maharashtra 412207.
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; 2026 Dr. Sarita&apos;s Gynae Clinic. All rights reserved.</p>
          <p>Dr. Sarita Narayan (M.B.B.S., DGO) &bull; Wagholi, Pune</p>
        </div>
      </div>
    </footer>
  );
}
