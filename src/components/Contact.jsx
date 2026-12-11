import React from 'react';
import { Phone, MapPin, MessageCircle, ExternalLink } from 'lucide-react';

const MAP_QUERY = encodeURIComponent(
  'Wagholi Aarambh Commercial, IVY Estate, Opp. IVY Botanica, Nagar Road, Wagholi, Pune, Maharashtra 412207'
);

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact__header reveal-up">
          <span className="section-eyebrow">Contact &amp; Location</span>
          <h2 className="section-title contact__title-gradient">
            Visit Dr. Sarita&apos;s Gynae Clinic
          </h2>
          <p className="section-subtitle">
            Conveniently located on Nagar Road in Wagholi, Pune. Reach out by phone or
            WhatsApp to book your consultation.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info reveal-up">
            <div className="contact__card">
              <div className="contact__item">
                <div className="contact__icon">
                  <Phone size={22} />
                </div>
                <div>
                  <h3>Phone</h3>
                  <a href="tel:+919167070848" className="contact__link">
                    091670 70848
                  </a>
                  <p className="contact__hint">Click to call for appointments &amp; enquiries</p>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__icon contact__icon--whatsapp">
                  <MessageCircle size={22} />
                </div>
                <div>
                  <h3>WhatsApp</h3>
                  <a
                    href="https://wa.me/919167070848"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__link"
                  >
                    +91 91670 70848
                  </a>
                  <p className="contact__hint">Message us directly on WhatsApp</p>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__icon">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3>Clinic Address</h3>
                  <address className="contact__address">
                    Dr. Sarita Narayani, Office No. 101, Wagholi Aarambh Commercial, IVY
                    Estate, Opp. IVY Botanica, Nagar Road, Wagholi, Pune, Maharashtra
                    412207.
                  </address>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__directions"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              <div className="contact__cta-row">
                <a href="tel:+919167070848" className="btn btn-primary">
                  <Phone size={17} />
                  <span>Call Now</span>
                </a>
                <a
                  href="https://wa.me/919167070848"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={17} />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>

          <div className="contact__map-wrap reveal-up">
            <div className="contact__map-badge">
              <MapPin size={15} />
              <span>Wagholi Aarambh Commercial, IVY Estate</span>
            </div>
            <iframe
              title="Dr. Sarita's Gynae Clinic Location Map"
              src={`https://maps.google.com/maps?q=${MAP_QUERY}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="contact__map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
