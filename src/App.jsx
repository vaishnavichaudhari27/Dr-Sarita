import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutDoctor from './components/AboutDoctor';
import Experience from './components/Experience';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import AppointmentCTA from './components/AppointmentCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance & staggered text
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-ref__photo', {
        scale: 0.94,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Scroll reveal for sections
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // Image reveal
      gsap.utils.toArray('.reveal-image').forEach((el) => {
        gsap.from(el, {
          scale: 0.95,
          opacity: 0,
          duration: 0.9,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // About section staggered highlights & floating badge
      gsap.from('.about__highlight-item', {
        x: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.about__highlights',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.to('.about__exp-tag', {
        y: -6,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Staggered service cards
      gsap.from('.service-card', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.services__grid',
          start: 'top 84%',
          once: true,
        },
      });

      // Staggered why-choose-us cards + gentle floating icons
      gsap.from('.why-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.why__grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.to('.why-card__icon', {
        y: -4,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.2,
      });

      // Contact cards staggered slide-in
      gsap.from('.contact__item', {
        x: -24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.contact__grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <AboutDoctor />
        <Experience />
        <Services />
        <WhyChooseUs />
        <AppointmentCTA />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
