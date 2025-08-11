import React from 'react';

// Stories of Impact Section
const StoriesOfImpactSection = () => {
  return (
    <section 
      id="stories-of-impact" 
      className="py-16 md:py-24 bg-[var(--color-primary)] rounded-lg shadow-lg mx-4 md:mx-auto my-8"
    >
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center md:space-x-12">
        <div className="md:w-1/2 mb-8 md:mb-0">
          <img
            src="https://placehold.co/600x400/D1E9FF/000000?text=Case+Study"
            alt="Stories of Impact"
            className="rounded-lg shadow-xl w-full h-auto object-cover"
            onError={(e) => { 
              e.target.onerror = null; 
              e.target.src = "https://placehold.co/600x400/D1E9FF/000000?text=Image+Error"; 
            }}
          />
        </div>
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-primary-dark)] mb-6 rounded-md">
            Stories of Impact: case studies
          </h2>
          <p className="text-lg leading-relaxed text-[var(--color-text-secondary)] mb-8 rounded-md">
            Read about how our firms are working with clients to combine solutions with action bringing together deep industry knowledge with leading talent and innovative solutions.
          </p>
          <button className="bg-[var(--color-secondary)] text-[var(--color-primary)] font-semibold py-3 px-8 rounded-full shadow-lg hover:opacity-90 transition-all duration-300 transform hover:scale-105">
            Explore our Impact
          </button>
        </div>
      </div>
    </section>
  );
};

export default StoriesOfImpactSection;
