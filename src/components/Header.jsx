import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '/candid.svg'; // <-- Replace with actual logo path

const menuItems = [
  { label: 'Home', path: '/' },
  {
    label: 'Who We Are',
    children: [
      { label: 'Purpose & Values', path: '#' },
      { label: 'Our People', path: '/our_people' },
      { label: 'About Us', path: '/aboutus' },
    ],
  },
  {
    label: 'What We Do',
    children: [
      { label: 'Services Overview', path: '/services' },
      { label: 'Case Study', path: '/case_study' },
    ],
  },
  {
    label: 'Our Thinking',
    children: [
      { label: 'Insights', path: '#' },
      { label: 'Reports', path: '#' },
    ],
  },
  { label: 'Contact', path: '/contact' },
];

const NavLink = ({ label, path = '#', mobile = false }) => (
  <Link
    to={path}
    className={`block px-4 py-2 rounded-md transition-colors duration-200 flex items-center ${
      mobile
        ? 'text-[var(--color-text-secondary)] hover:bg-[var(--color-primary-light)]/20'
        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-light)]/10'
    }`}
  >
    {label}
  </Link>
);

const DropdownMenu = ({ items, onMouseLeave }) => (
  <div
    className="absolute left-0 top-full mt-0 w-full bg-white text-[var(--color-text-primary)] shadow-xl rounded-b-lg overflow-hidden"
    onMouseLeave={onMouseLeave}
  >
    <div className="p-6">
      <h4 className="text-[var(--color-text-secondary)] text-sm font-semibold mb-4">
        {items[0].label.split(' ')[0]}
      </h4>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index}>
            <Link
              to={item.path}
              className="flex items-center justify-between text-[var(--color-text-secondary)] hover:text-[var(--color-primary-dark)] hover:bg-[var(--color-primary-light)]/10 px-3 py-2 rounded-md transition-colors duration-200"
            >
              {item.label}
              <svg
                className="w-4 h-4 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                ></path>
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const MobileDropdownNavLink = ({ label, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full px-4 py-2 text-[var(--color-text-secondary)] hover:bg-[var(--color-primary-light)]/20 rounded-md focus:outline-none"
      >
        {label}
        <svg
          className={`w-4 h-4 transform transition-transform duration-200 ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          ></path>
        </svg>
      </button>
      {isOpen && (
        <div className="pl-6 pt-2 pb-1 space-y-1">
          {children.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className="block px-3 py-1 text-sm text-[var(--color-text-secondary)] hover:bg-[var(--color-primary-light)]/20 rounded-md"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMouseEnter = (label) => setActiveDropdown(label);
  const handleMouseLeave = () => setActiveDropdown(null);

  return (
    <header className="bg-white shadow-lg relative z-50">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/">
          <img src={logo} alt="Candid HSC Logo" className="h-12 w-auto" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {menuItems.map((item, index) =>
            item.children ? (
              <div
                key={index}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <NavLink label={item.label} />
                {activeDropdown === item.label && (
                  <DropdownMenu items={item.children} onMouseLeave={handleMouseLeave} />
                )}
              </div>
            ) : (
              <NavLink key={index} label={item.label} path={item.path} />
            )
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-[var(--color-text-secondary)] focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={
                  isMobileMenuOpen
                    ? 'M6 18L18 6M6 6l12 12'
                    : 'M4 6h16M4 12h16M4 18h16'
                }
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg pb-4">
          {menuItems.map((item, index) =>
            item.children ? (
              <MobileDropdownNavLink
                key={index}
                label={item.label}
                children={item.children}
              />
            ) : (
              <NavLink key={index} label={item.label} path={item.path} mobile />
            )
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
