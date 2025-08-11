import React from 'react';

// Hero section for Case Studies & Articles
const CaseStudiesHero = () => (
  <section className="bg-[#0B9F94] text-white py-20 px-4 md:px-12 flex items-center justify-between">
    <div className="max-w-3xl">
      <h1 className="text-5xl md:text-7xl font-extrabold mb-6">Case Studies & Articles</h1>
      <p className="text-xl md:text-2xl font-light mb-8">
        We take great pride in our work and are delighted to share our case studies with you.
      </p>
      <p className="text-lg md:text-xl text-gray-300 mb-10">
        Collaborating closely with our clients, we drive meaningful, positive change—no matter the size of the organisation or the cultural challenges encountered. At the core of our approach lies a set of values that deeply connect with our clients, guiding and inspiring our team in every project we deliver.
      </p>
    </div>
    <div className="hidden lg:block w-[400px] h-[300px]">
      {/* Placeholder for the abstract circular graphic from the design */}
      <img src="https://www.greatplacetowork.com/images/ads/Midpage_Banner_books.webp" alt="Abstract graphic" className="rounded-lg animate-spin-slow" />
    </div>
  </section>
);

// Section for Case Studies
const CaseStudiesSection = () => {
  const caseStudies = [
    { title: 'Sepsis Management', details: 'Order Set Updates', type: 'CASE STUDIES' },
    { title: 'BPA', details: 'Management', type: 'CASE STUDIES' },
  ];

  return (
    <section className="bg-white py-16 px-4 md:px-12 text-black">
      <h2 className="text-4xl font-bold text-center mb-12">Case Studies</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {caseStudies.map((item, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-gray-500 mb-4">{item.details}</p>
            <div className="w-full h-40 bg-gray-200 rounded-md">
              {/* Placeholder for a preview image */}
              <img src={`https://placehold.co/400x200/e2e8f0/0f172a?text=Case+Study+${index + 1}`} alt="Case study visual" className="w-full h-full object-cover rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Section for Articles
const ArticlesSection = () => {
  const articles = [
    { title: 'PLANNING AND IMPLEMENTING AN ELECTRONIC PATIENT RECORD (EPR) SYSTEM', details: 'Assessing Current Healthcare', type: 'ARTICLES' },
  ];

  return (
    <section className="bg-white py-16 px-4 md:px-12 text-black">
      <h2 className="text-4xl font-bold text-center mb-12">Articles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {articles.map((item, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-gray-500 mb-4">{item.details}</p>
            <div className="w-full h-40 bg-gray-200 rounded-md">
              {/* Placeholder for a preview image */}
              <img src={`https://placehold.co/400x200/e2e8f0/0f172a?text=Article+${index + 1}`} alt="Article visual" className="w-full h-full object-cover rounded-md" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const CaseStudiesPage = () => (
  <div>
    <CaseStudiesHero />
    <CaseStudiesSection />
    <ArticlesSection />
  </div>
);

export default CaseStudiesPage;
