import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export default function AppointmentCTA() {
  return (
    <section id="appointment" className="cta-section">
      <div className="container">
        <div className="cta-box reveal-up">
          <div className="cta-box__content">
            <span className="cta-box__eyebrow">Book Your Consultation</span>
            <h2 className="cta-box__title">Your Health Deserves Experienced Care.</h2>
            <p className="cta-box__desc">
              Schedule an appointment with Dr. Sarita Narayan in Wagholi, Pune. Call us
              directly or reach out on WhatsApp for quick assistance.
            </p>
          </div>

          <div className="cta-box__actions">
            <a href="tel:+919167070848" className="btn btn-primary cta-box__btn">
              <Phone size={18} />
              <span>Call for Appointment</span>
            </a>
            <a
              href="https://wa.me/919167070848"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp cta-box__btn"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
