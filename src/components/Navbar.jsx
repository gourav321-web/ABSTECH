import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';

// Using public path for the logo
const companyLogo = '/assets/companylogo.png';

// Navigation data with children
const navItems = [
  { path: '/', label: 'Home' },
  { 
    path: '/about', 
    label: 'About Us',
    children: [
      { path: '/about/business-profile', label: 'Business Profile' },
      { path: '/about/our-approach', label: 'Our Approach' },
      { path: '/about/culture', label: 'Culture' },
      { path: '/about/diversity', label: 'Diversity' },
      { path: '/about/investor', label: 'Investor' },
      { path: '/about/beyond-business', label: 'Beyond Business' }
    ]
  },
  { 
    path: '/services', 
    label: 'Our Services',
    children: [
      { path: '/services/absit-training', label: 'Absit Training' },
      { path: '/services/absolute-smsing', label: 'Absolute SMSing' },
      { path: '/services/msg-bar', label: 'Msg Bar' }
    ]
  },
  { 
    path: '/products', 
    label: 'Products',
    children: [
      { path: '/products/arch-studio', label: 'Arch Studio' },
      { path: '/products/best-of-architects', label: 'Best of Architects' },
      { path: '/products/cadmax-tutorial', label: 'CadMax Tutorial' },
      { path: '/products/cadmax-tutorial-hindi', label: 'CadMax Tutorial Hindi' },
      { path: '/products/high-tech-digital-dining', label: 'High Tech Digital Dining' },
      { path: '/products/rendering-engine', label: 'Rendering Engine' }
    ]
  },
  { 
    path: '/industries', 
    label: 'Industries',
    children: [
      { path: '/industries/architecture', label: 'Architecture' },
      { path: '/industries/education', label: 'Education' },
      { path: '/industries/hospitality', label: 'Hospitality' },
      { path: '/industries/marketing', label: 'Marketing' }
    ]
  },
  { 
    path: '/terms', 
    label: 'Terms of Use',
    children: [
      { path: '/terms/careers', label: 'Careers' },
      { path: '/terms/employees', label: 'Employees' },
      { path: '/terms/legal', label: 'Legal' },
      { path: '/terms/our-clients', label: 'Our Clients' },
      { path: '/terms/suggestions', label: 'Suggestions' }
    ]
  },
  { path: '/contact', label: 'Contact Us' }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const toggleMenu = (e) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
    if (!isOpen) {
      setOpenDropdown(null);
    }
  };

  const toggleDropdown = (index, e) => {
    e.stopPropagation();
    if (isOpen) {
      // On mobile, navigate to parent route on first click, show children on second click
      if (openDropdown === index) {
        navigate(navItems[index].path);
        setIsOpen(false);
        setOpenDropdown(null);
      } else {
        setOpenDropdown(openDropdown === index ? null : index);
      }
    } else {
      // On desktop, just toggle the dropdown
      setOpenDropdown(openDropdown === index ? null : index);
    }
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const menu = document.querySelector('.nav-menu');
      const menuButton = document.querySelector('button[aria-label="Toggle menu"]');
      
      if (isOpen && menu && menuButton && 
          !menu.contains(event.target) && 
          !menuButton.contains(event.target)) {
        setIsOpen(false);
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white h-[100px] w-full flex justify-center items-center text-lg sticky top-0 z-50 shadow-sm font-['Roboto',_sans-serif]">
      <div className="container mx-auto px-4 h-full flex justify-between items-center">
        {/* Company Logo */}
        <Link to="/" className="text-white justify-self-start cursor-pointer no-underline text-2xl flex items-center font-bold">
          <img src={companyLogo} alt="Company Logo" className="h-[60px] w-auto object-contain" />
        </Link>

        {/* Mobile menu button */}
        <button 
          type="button"
          className="md:hidden absolute top-1/2 right-0 transform -translate-y-1/2 -translate-x-4 text-3xl cursor-pointer focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <FontAwesomeIcon 
            icon={isOpen ? faTimes : faBars} 
            className="text-[#252525]" 
          />
        </button>

        {/* Navigation Menu */}
        <ul 
          className={`nav-menu ${isOpen 
            ? 'fixed inset-0 top-[100px] left-0 w-full h-[calc(100vh-100px)] bg-white z-40 overflow-y-auto py-4 px-6' 
            : 'hidden md:flex md:items-center md:space-x-6'}`}
        >
          {navItems.map((item, index) => (
            <li 
              key={item.path} 
              className={`relative group ${isOpen ? 'mb-2' : ''}`}
              onMouseEnter={() => !isOpen && item.children && setOpenDropdown(index)}
              onMouseLeave={() => !isOpen && setOpenDropdown(null)}
            >
              <div className="flex items-center">
                <Link 
                  to={item.path}
                  onClick={(e) => {
                    if (isOpen && item.children) {
                      e.preventDefault();
                      toggleDropdown(index, e);
                    } else {
                      setIsOpen(false);
                      setOpenDropdown(null);
                    }
                  }}
                  className={`block py-2 px-3 rounded-md transition-colors duration-200 ${
                    location.pathname === item.path || 
                    (item.children && item.children.some(child => 
                      location.pathname.startsWith(child.path)
                    ))
                      ? 'text-[#4a90e2] font-semibold' 
                      : 'text-[#252525] hover:text-[#4a90e2]'
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button 
                    onClick={(e) => toggleDropdown(index, e)}
                    className="md:hidden ml-1 text-[#252525] focus:outline-none"
                    aria-expanded={openDropdown === index}
                    aria-label={`Toggle ${item.label} submenu`}
                  >
                    <FontAwesomeIcon 
                      icon={openDropdown === index ? faChevronUp : faChevronDown} 
                      className="w-4 h-4"
                    />
                  </button>
                )}
              </div>
              
              {/* Dropdown Menu */}
              {item.children && (
                <div 
                  ref={dropdownRef}
                  className={`${isOpen 
                    ? (openDropdown === index ? 'block' : 'hidden')
                    : 'hidden group-hover:block absolute left-0 mt-0 w-56 bg-white shadow-lg rounded-md py-1 z-50'}`}
                >
                  <div className={`${isOpen ? 'pl-4 mt-2 space-y-2' : 'py-1'}`}>
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={() => {
                          setIsOpen(false);
                          setOpenDropdown(null);
                        }}
                        className={`block px-4 py-2 text-sm ${
                          location.pathname === child.path
                            ? 'bg-blue-50 text-blue-700 font-medium'
                            : 'text-gray-700 hover:bg-gray-100'
                        } ${isOpen ? 'rounded-md' : 'rounded'}`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
