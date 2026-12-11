import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <div className="floating-actions" aria-label="Quick Contact Actions">
      <a
        href="tel:+919167070848"
        className="floating-btn floating-btn--call"
        aria-label="Call Dr. Sarita's Gynae Clinic"
      >
        <Phone size={20} />
        <span>Call</span>
      </a>
      <a
        href="https://wa.me/919167070848"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn floating-btn--whatsapp"
        aria-label="WhatsApp Dr. Sarita's Gynae Clinic"
      >
        <MessageCircle size={20} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
