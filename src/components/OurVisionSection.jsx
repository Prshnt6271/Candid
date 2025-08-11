import React from 'react';

// Our Vision Section
const OurVisionSection = () => {
  return (
    <section 
      id="our-vision" 
      className="py-16 md:py-24 bg-[var(--color-primary-light)]/10 rounded-lg shadow-lg mx-4 md:mx-auto my-8"
    >
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary-dark)] mb-10 rounded-md">
          OUR VISION
        </h2>
        <div className="max-w-3xl mx-auto">
          <p className="text-xl md:text-2xl leading-relaxed text-[var(--color-text-secondary)] italic rounded-md">
            "Empowering healthcare employees with meaningful implementation of digital technology to benefit patient care."
          </p>
          {/* Icon or graphic representing vision/empowerment */}
          <div className="mt-8">
            <svg 
              className="mx-auto w-20 h-20 text-[var(--color-primary-dark)]" 
              fill="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h2v-6h-2v6zm0-8h2V7h-2v2z"></path>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurVisionSection;
