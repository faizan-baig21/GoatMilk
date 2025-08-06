// src/pages/Home.jsx
import React from 'react';
import { motion } from 'framer-motion';
import WhatsAppButton from '../components/WhatsAppButton';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Section 1: Hero */}
      <section className="hero-section animate-fade-in">
        <div className="hero-overlay"></div>
        <div className="hero-content text-center">
          <motion.h1
            className="hero-title gradient-text"
            initial={{ opacity: 0, y: -100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            GoatMilk Australian Infant Formula
          </motion.h1>
          <p className="hero-subtitle">
            Trusted by Australian and British mums for gentle, nourishing care.
          </p>
        </div>
      </section>

     <div className="container mt-5 mb-5">
  {/* Section 2: Introduction */}
<section className="intro mb-5 d-flex align-items-center flex-wrap justify-content-between">
  
<motion.img
  initial={{ x: -100, opacity: 0, scale: 0.95 }}
  animate={{ x: 0, opacity: 1, scale: 1 }}
  transition={{ duration: 1.2, ease: 'easeOut' }}
  src="/images/oli homepage 2.jpg"  // ✅ Correct path
  alt="Goatmilk intro"
  className="img-fluid section-img mb-3"
  style={{ maxWidth: '400px', borderRadius: '12px' }}
/>


  {/* Text Animation */}
  <motion.div
    initial={{ x: 100, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ duration: 1.2, ease: 'easeOut' }}
    className="text-section"
    style={{ flex: '1 1 400px', paddingLeft: '1rem' }}
  >
    <h2 className="mb-3 gradient-heading">Why GoatMilk Formula?</h2>
    <p style={{ lineHeight: '1.7', fontSize: '1.05rem' }}>
      Goat milk is naturally rich in <strong>prebiotics called oligosaccharides</strong>, which support better digestion. In fact, goat milk contains <strong>up to 6x more natural oligos</strong> than cow’s milk — making it a <strong>gentler, tummy-friendly choice</strong>.<br /><br />
      Unlike synthetic prebiotics (like GOS/FOS), these natural oligos are more easily absorbed, helping reduce <strong>cramping, gas, and constipation</strong> in toddlers. Plus, with added <strong>probiotics and essential vitamins</strong>, Oli6® Goat Milk Formula supports a <strong>healthy gut and overall comfort</strong> for growing kids.
    </p>
  </motion.div>
</section>

        {/* Section 3: Benefits */}
        <section className="benefits mb-5 animate-zoom-in">
          <h2>Key Benefits for Your Baby</h2>
          <img src="/assets/oli homepage 2.jpg" alt="Benefits" className="img-fluid section-img float-end ms-3" />
          <p>
            Goat milk is easier to digest than cow’s milk as it lacks agglutinin, promoting faster gastric emptying and supporting gut health. It's naturally rich in calcium, magnesium, Vitamin A and C—essential for your baby’s bone growth and immunity.
          </p>
        </section>

        {/* Section 4: How It's Made */}
        <section className="process mb-5 animate-slide-left">
          <h2>Our Safe & Trusted Process</h2>
          <img src="/images/goat_process.jpg" alt="Process" className="img-fluid section-img float-start me-3" />
          <p>
            Our formula is produced in certified Australian facilities under strict quality control. We follow stringent hygiene standards and ensure every ingredient is safe, traceable, and non-GMO—delivering purity in every drop.
          </p>
        </section>

        {/* Section 5: Trusted by Moms */}
        <section className="trust mb-5 animate-slide-right">
          <h2>Endorsed by Australian & British Moms</h2>
          <img src="/images/goat_moms.jpg" alt="Moms trust" className="img-fluid section-img float-end ms-3" />
          <p>
            Mothers from both Australia and the UK trust GoatMilk formula for its gentle care. Countless testimonials praise its mild taste, easy digestion, and proven safety—making it a beloved choice for early nutrition.
          </p>
        </section>

        <WhatsAppButton />
      </div>
    </div>
  );
};

export default Home;
