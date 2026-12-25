
import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Phone, MapPin } from 'lucide-react';
import clinicLogo from '../assets/logo/clinic-logo.jpg';

const NAV_LINKS = [
  { label: 'Home', href: '#home', active: true },
  { label: 'About Doctor', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>

      {/* Topbar */}
      <div className="navbar__topbar">
        <div className="container navbar__topbar-inner">

          {/* Address */}
          <a
            href="https://maps.app.goo.gl/FgmJpaAHm8FqPgnE9"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__topbar-item navbar__address"
          >
            <MapPin size={14} />
            <span>
              Office No. 101, Wagholi Aarambh Commercial,
              IVY Estate, Nagar Road, Wagholi, Pune 412207
            </span>
          </a>

          {/* Phone Numbers */}
          <div className="navbar__phone-group">

            <a
              href="tel:+8805212929"
              className="navbar__topbar-item navbar__topbar-phone"
            >
              <Phone size={14} />
              <span>+88052 12929</span>
            </a>

            <a
              href="tel:+919167070848"
              className="navbar__topbar-item navbar__topbar-phone"
            >
              <Phone size={14} />
              <span>+91 91670 70848</span>
            </a>

          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container navbar__inner">

        <a
          href="#home"
          className="navbar__brand"
          aria-label="Dr. Sarita's Gynae Clinic Home"
        >
          <img
            src={clinicLogo}
            alt="Dr. Sarita's Gynae Clinic Logo"
            className="navbar__logo"
          />
        </a>

        <nav className="navbar__nav" aria-label="Primary Navigation">
          <ul className="navbar__list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`navbar__link ${
                    item.active ? 'navbar__link--active' : ''
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">

          <a href="#appointment" className="btn btn-primary navbar__cta">
            <Calendar size={16} />
            <span>Book Appointment</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`navbar__mobile ${
          mobileOpen ? 'navbar__mobile--open' : ''
        }`}
      >
        <ul className="navbar__mobile-list">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="navbar__mobile-link"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__mobile-actions">

          <a
            href="tel:+919167070848"
            className="btn btn-outline navbar__mobile-cta"
          >
            <Phone size={16} />
            <span>091670 70848</span>
          </a>

          <a
            href="#appointment"
            className="btn btn-primary navbar__mobile-cta"
            onClick={handleLinkClick}
          >
            <Calendar size={16} />
            <span>Book Appointment</span>
          </a>

        </div>
      </div>

    </header>
  );
}          
