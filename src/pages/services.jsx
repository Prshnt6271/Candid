import React from 'react';

// Hero Section
const HeroSection = () => (
  <section className="bg-[#0B9F94] text-white py-20 px-4 md:px-12 flex items-center justify-between">
    <div className="max-w-3xl">
      <h1 className="text-5xl md:text-7xl font-extrabold mb-6">Our Services</h1>
      <p className="text-xl md:text-2xl font-light mb-8">
        We help you stay ahead of corporate reporting requirements and trends, and support the development of your finance...
      </p>
      <p className="text-lg md:text-xl text-[#E0FDFC] mb-10">
        We bring together diverse skills and industry experience across our global network, with leading-edge technology, to deliver high-quality reports and valuable insights.
      </p>
      <div className="flex space-x-4">
        <button className="bg-[#00F6FF] text-black font-semibold py-3 px-8 rounded-full transition-colors duration-300 hover:bg-[#0B9F94] hover:text-white">
          Contact us
        </button>
        <button className="bg-transparent text-white font-semibold py-3 px-8 rounded-full border border-white transition-colors duration-300 hover:bg-white hover:text-[#0B9F94]">
          Submit RFP
        </button>
      </div>
    </div>
    <div className="hidden lg:block w-[300px] h-[300px]">
      <img src="https://via.placeholder.com/300" alt="Abstract graphic" className="rounded-full animate-spin-slow" />
    </div>
  </section>
);

// Service Cards
const ServicesCardsSection = () => {
  const eprServices = [
    'EPR Implementation Strategy',
    'Testing',
    'Application Staff Augmentation',
    'Command Center Support',
    'Projects & Resource Planning',
    'Training',
    'Go Live/Activation',
    'Data Strategy & Migration',
  ];

  const appManagementServices = [
    'System Upgrades',
    'System Enhancements',
    'Service Improvement / Re-engineering',
    'Targeted Projects',
    'Staff Augmentation',
  ];

  return (
    <section className="bg-white py-16 px-4 md:px-12 text-[#000000]">
      <h2 className="text-4xl font-bold text-center mb-12">Explore Our Services</h2>
      <div className="flex flex-col md:flex-row justify-center space-y-8 md:space-y-0 md:space-x-8">
        {[{ title: 'EPR Implementation Services', items: eprServices },
          { title: 'Application Management Services', items: appManagementServices }
        ].map((serviceGroup, idx) => (
          <div key={idx} className="bg-[#0B9F94] text-white p-6 rounded-lg shadow-lg flex-1 max-w-lg">
            <h3 className="text-2xl font-bold mb-4">{serviceGroup.title}</h3>
            <ul className="space-y-3">
              {serviceGroup.items.map((service, index) => (
                <li key={index} className="flex items-start text-lg">
                  <svg className="w-5 h-5 text-[#00F6FF] mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {service}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

// Our Thinking Section
const OurThinkingSection = () => {
  const articles = [
    { title: 'Article 1 Title', readTime: '6 minute read' },
    { title: 'Article 2 Title', readTime: '4 minute read' },
    { title: 'Article 3 Title', readTime: '5 minute read' },
    { title: 'Article 4 Title', readTime: '5 minute read' },
  ];

  return (
    <section className="bg-white py-16 px-4 md:px-12 text-[#000000]">
      <h2 className="text-4xl font-bold text-center mb-12">Our Thinking</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {articles.map((article, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold mb-2">{article.title}</h3>
            <p className="text-sm text-[#4B4B4B] mb-4">Perspective | {article.readTime}</p>
            <div className="w-full h-40 bg-gray-200 rounded-md">
              <img src="https://via.placeholder.com/400x200" alt="Article visual" className="w-full h-full object-cover rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Join Us Section
const JoinUsSection = () => (
  <section className="bg-[#0B9F94] text-white py-16 px-4 md:px-12 flex flex-col md:flex-row items-center justify-center">
    <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
      <img src="https://via.placeholder.com/400x400" alt="Connect, Develop, Lead" className="rounded-lg" />
    </div>
    <div className="md:w-1/2 md:pl-16 text-center md:text-left">
      <h2 className="text-4xl font-bold mb-4">Join Us</h2>
      <p className="text-lg text-[#E0FDFC] mb-8">
        Deciding the career for you is more than simply “landing the job.” It’s finding a place where you know you make a difference each day, where you can be your most authentic self.
      </p>
      <button className="bg-[#00F6FF] text-black font-semibold py-3 px-8 rounded-full transition-colors duration-300 hover:bg-white">
        Explore Careers
      </button>
    </div>
  </section>
);

// Main Component
const ServicesPage = () => (
  <div>
    <HeroSection />
    <ServicesCardsSection />
    <OurThinkingSection />
    <JoinUsSection />
  </div>
);

export default ServicesPage;
