import React from 'react';
import WhatsAppButton from '../components/WhatsAppButton';

const About = () => {
  return (
    <>
      <div className="container mt-5">
        <h1 className="text-center mb-4">About Us</h1>

        <div className="row mb-5">
          <div className="col-md-6">
            <img
              src="/images/milk1.jpg"
              alt="Fresh Milk"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-6">
            <h3>Who We Are</h3>
            <p>
              We are a passionate dairy brand located in your neighborhood,
              delivering farm-fresh milk and other dairy products with love and hygiene. 
              Our milk is sourced from healthy cows and delivered fresh daily.
            </p>
            <p>
              With years of experience, our mission is to keep your family healthy
              with dairy that’s fresh, organic, and free from chemicals or preservatives.
            </p>
          </div>
        </div>

        <div className="row align-items-center mb-5">
          <div className="col-md-6 order-md-2">
            <img
              src="/images/delivery.jpg"
              alt="Delivery Service"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-6 order-md-1">
            <h3>Why Choose Us?</h3>
            <ul>
              <li>✔️ 100% Pure, Fresh, and Organic Milk</li>
              <li>✔️ No preservatives or additives</li>
              <li>✔️ Quick, hygienic, and daily delivery</li>
              <li>✔️ Affordable pricing with subscription options</li>
              <li>✔️ Trusted by hundreds of local families</li>
            </ul>
          </div>
        </div>

        <div className="row mb-5">
          <div className="col-md-6">
            <img
              src="/images/farm.jpg"
              alt="Our Dairy Farm"
              className="img-fluid rounded shadow"
            />
          </div>
          <div className="col-md-6">
            <h3>Our Farm</h3>
            <p>
              Our cows are raised in a clean, open, and natural environment. 
              They are fed a balanced diet and receive the best care to ensure
              their health and your milk’s quality.
            </p>
            <p>
              We believe that pure milk starts with happy cows. Come visit us to
              see where your milk comes from!
            </p>
          </div>
        </div>
      </div>

      <WhatsAppButton />
    </>
  );
};

export default About;
