import React from 'react';

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-white text-[var(--color-text-primary)] py-12 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div>
            <h3 className="text-[var(--color-primary-dark)] font-semibold mb-4 rounded-md">Get in touch</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Explore careers</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">View locations</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Learn about Candid HSC</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[var(--color-primary-dark)] font-semibold mb-4 rounded-md">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Assurance</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Audit</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Business Process Solutions</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Customer</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Cyber</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Candid HSC Private</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Engineering, AI & Data</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Enterprise Technology & Performance</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[var(--color-primary-dark)] font-semibold mb-4 rounded-md">About Candid HSC</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Partnerships</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Events</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Press releases</a></li>
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Alumni</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[var(--color-primary-dark)] font-semibold mb-4 rounded-md">Careers</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">Job Search</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <div className="text-sm text-gray-500 mb-4 sm:mb-0 rounded-md">
            &copy; {new Date().getFullYear()} Candid HealthSystems Consultants Ltd. All rights reserved.
          </div>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-500 hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">
              {/* Facebook Icon */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.262c-1.225 0-1.628.76-1.628 1.563V12h2.773l-.443 2.89h-2.33V22C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
            </a>
            <a href="#" className="text-gray-500 hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">
              {/* LinkedIn Icon */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
            </a>
            <a href="#" className="text-gray-500 hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">
              {/* X (Twitter) Icon */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.901 1.153h3.68l-8.042 9.167L24 22.846h-7.406l-5.8-6.517L5.065 22.846H1.36l8.192-9.31L0 1.154h7.594l4.982 5.835L18.901 1.153zm-1.051 19.492h2.2L5.416 3.737H3.09L17.85 20.645z" /></svg>
            </a>
            <a href="#" className="text-gray-500 hover:text-[var(--color-accent)] transition-colors duration-200 rounded-md">
              {/* YouTube Icon */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M19.612 6.045a2.768 2.768 0 00-1.936-1.936C16.867 3.5 12 3.5 12 3.5s-4.867 0-5.676.609A2.768 2.768 0 004.39 6.045C3.5 7.078 3.5 12 3.5 12s0 4.922.89 5.955a2.768 2.768 0 001.936 1.936C7.133 20.5 12 20.5 12 20.5s4.867 0 5.676-.609a2.768 2.768 0 001.936-1.936C20.5 16.922 20.5 12 20.5 12s0-4.922-.888-5.955zM10 15.5V8.5L16 12l-6 3.5z" clipRule="evenodd" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
