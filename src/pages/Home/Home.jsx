import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faArrowRight, 
  faCode, 
  faShieldAlt, 
  faMobileAlt, 
  faChartLine,
  faChevronLeft,
  faUtensils,
  faCommentDots,
  faLaptopCode,
  faLanguage,
  faCube,
  faBuilding,
  faAward,
  faRulerCombined,
  faLayerGroup,
  faUsers,
  faGraduationCap,
  faChevronRight
} from '@fortawesome/free-solid-svg-icons';

// Local images from public/assets/homeimg directory
const img1 = '/assets/homeimg/firstscroll.jpg';
const img2 = '/assets/homeimg/secondscroll.jpg';
const img3 = '/assets/homeimg/thirdscroll.jpg';
const img4 = '/assets/homeimg/fourthscroll.jpg';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideInterval = useRef();
  const slides = [
    {
      image: img1,
      title: 'Gamify Your Office Activities With Us',
      description: 'Architectural sector is one of the most booming sectors offering a wide range of professional requisite for the 2D & 3D designers, and among the designing software\'s AutoCAD leads the industry. AutoCAD package is widely used for design.'
    },
    {
      image: img2,
      title: 'A Virtual Robot To Scale Up Operations',
      description: 'Absolute SMSing suite from the Absit is an initiative in upgrading the messaging world with the fastest and easy to use messaging features. Absolute SMSing offers the finest and effective messaging service via its Bulk SMSing.'
    },
    {
      image: img3,
      title: 'High Tech Digital Dining',
      description: 'Hi-Tech Digital Dining the name says it all, a sophisticated system by AbsIT with forward-looking design, clever features and exclusive Hi-tech technology providing fast and smart way of ordering at customers delight.'
    },
    {
      image: img4,
      title: 'Best of Architects',
      description: 'Is the first of its-kind product, providing innumerous ideas, concepts and opportunities in the state-of-the-art world of design coupled and limited only by your imagination. Here we are with thousands of Interiors...'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Auto slide
  useEffect(() => {
    const autoPlay = () => {
      nextSlide();
    };

    slideInterval.current = setInterval(autoPlay, 5000);

    return () => {
      if (slideInterval.current) {
        clearInterval(slideInterval.current);
      }
    };
  }, []);

  // Reset timer on manual navigation
  const resetInterval = () => {
    if (slideInterval.current) {
      clearInterval(slideInterval.current);
    }
    slideInterval.current = setInterval(() => {
      nextSlide();
    }, 5000);
  };
  const features = [
    {
      icon: <FontAwesomeIcon icon={faCode} className="w-8 h-8 text-blue-600" />,
      title: 'Modern Development',
      description: 'Cutting-edge solutions using the latest technologies and best practices.'
    },
    {
      icon: <FontAwesomeIcon icon={faMobileAlt} className="w-8 h-8 text-green-600" />,
      title: 'Responsive Design',
      description: 'Perfectly optimized for all devices and screen sizes.'
    },
    {
      icon: <FontAwesomeIcon icon={faShieldAlt} className="w-8 h-8 text-purple-600" />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security and 99.9% uptime guarantee.'
    },
    {
      icon: <FontAwesomeIcon icon={faChartLine} className="w-8 h-8 text-yellow-600" />,
      title: 'Performance',
      description: 'Lightning fast load times and optimized performance.'
    },
  ];

  const [counters, setCounters] = useState([0, 0, 0, 0]);
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            const targetValues = [250, 28, 85, 235];
            const duration = 2000; // 2 seconds
            const interval = 50; // Update every 50ms
            const steps = duration / interval;
            const increments = targetValues.map(value => value / steps);
            
            let currentCounts = [0, 0, 0, 0];
            let step = 0;
            
            const counter = setInterval(() => {
              step++;
              currentCounts = currentCounts.map((count, i) => {
                if (step >= steps) return targetValues[i];
                return Math.ceil(count + increments[i]);
              });
              
              setCounters(currentCounts);
              
              if (step >= steps) {
                clearInterval(counter);
              }
            }, interval);
          }
        });
      },
      { threshold: 0.5 }
    );
    
    if (statsRef.current) {
      observer.observe(statsRef.current);
    }
    
    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [hasAnimated]);

  const stats = [
    { value: counters[0], label: 'Cups Of Coffee' },
    { value: counters[1], label: 'Awards Won' },
    { value: counters[2], label: 'Satisfied Clients' },
    { value: counters[3], label: 'Projects Finished' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Carousel */}
      <section className="relative h-screen overflow-hidden -mt-20">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src="/assets/homeimg/game.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        {/* Slides */}
        <div className="relative h-full w-full">
          {slides.map((slide, index) => (
            <div 
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            >
              <div className="absolute inset-0 bg-black/30 z-0"></div>
              <img 
                src={slide.image} 
                alt={`Slide ${index + 1}`} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center text-center px-4 z-10">
                <div className="max-w-6xl mx-auto">
                  <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8 text-white/90">
                    {slide.description}
                  </p>
                  <div className="flex flex-col items-center mt-4">
                    <button 
                      className="px-6 py-2 text-white border-2 border-white/50 rounded-full hover:bg-white/10 transition-colors duration-300"
                      onClick={(e) => e.preventDefault()}
                    >
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button 
          onClick={() => {
            prevSlide();
            resetInterval();
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors flex items-center justify-center"
          aria-label="Previous slide"
        >
          <FontAwesomeIcon icon={faChevronLeft} className="w-6 h-6" />
        </button>
        
        <button 
          onClick={() => {
            nextSlide();
            resetInterval();
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors flex items-center justify-center"
          aria-label="Next slide"
        >
          <FontAwesomeIcon icon={faChevronRight} className="w-6 h-6" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentSlide(index);
                resetInterval();
              }}
              className={`w-3 h-3 rounded-full transition-colors ${index === currentSlide ? 'bg-white' : 'bg-white/50'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Spacer */}
      <div className="h-8 bg-white"></div>
      
      {/* About Section with Video Background */}
      <section className="relative py-20 overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src="/assets/homeimg/game.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl font-bold mb-8 text-white">About Absit</h2>
            <p className="text-lg md:text-xl leading-relaxed mb-8">
              A growing software company headquartered in Indore has helped people and businesses realize their objectives cost-effectively. Its innovations in security systems, architectural products and web applications have set the standards for excellence for small firms and companies in these markets. In the year 2003, we started as an educational institution providing coaching for computer science and Java technologies.
            </p>
            <button 
              className="px-6 py-2 text-white border-2 border-white/50 rounded-full hover:bg-white/10 transition-colors duration-300"
              onClick={(e) => e.preventDefault()}
            >
              Read More
            </button>
          </div>
        </div>
      </section>

      {/* What Makes Us Better Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-6">
              What makes us better company in our field?
            </h2>
            <p className="text-xl text-gray-600 max-w-5xl mx-auto">
              Absit is conducting research on Gamification, ie Implementation of game design elements in real-world contexts for non-gaming purposes, is to foster human motivation and performance in regard to a given activity.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Video Card 1 - High Tech Digital Dining */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative pt-[56.25%] bg-black">
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/qyB_RUCJbxM" 
                  title="High Tech Digital Dining" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen>
                </iframe>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">High Tech Digital Dining</h3>
                <p className="text-gray-600">Experience our innovative digital dining solutions that revolutionize the restaurant industry.</p>
              </div>
            </div>
            
            {/* Video Card 2 - Msg Bar */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative pt-[56.25%] bg-black">
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/GcaADegbcgg" 
                  title="Msg Bar" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen>
                </iframe>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Msg Bar</h3>
                <p className="text-gray-600">Discover our efficient messaging solution for seamless communication.</p>
              </div>
            </div>
            
            {/* Video Card 3 - Absolute SMSing */}
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="relative pt-[56.25%] bg-black">
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/DJZRXuazFAM" 
                  title="Absolute SMSing" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen>
                </iframe>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Absolute SMSing</h3>
                <p className="text-gray-600">Powerful SMS solutions for businesses of all sizes. Connect with your customers instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Absit Products Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-6">
              Absit Products
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our innovative solutions designed to transform your business operations and customer engagement.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product Card Template */}
            <div className="flex flex-col bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
              <div className="h-48 bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center">
                <FontAwesomeIcon icon={faUtensils} className="text-white text-5xl" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">High Tech Digital Dining</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  Hi-Tech Digital Dining the name says it all, a sophisticated system by AbsIT with forward-looking design, clever features.
                </p>
                <div className="mt-auto">
                  <Link to="/products/digital-dining" className="inline-flex items-center justify-center w-10 h-10 text-blue-600 hover:text-blue-800 font-medium hover:bg-gray-100 rounded-full transition-all duration-300">
                    
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 2 - CadMAX Tutorial */}
            <div className="flex flex-col bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
              <div className="h-48 bg-gradient-to-r from-green-500 to-teal-600 flex items-center justify-center">
                <FontAwesomeIcon icon={faLaptopCode} className="text-white text-5xl" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">CadMAX Tutorial</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  Architectural sector is one of the most booming sectors offering a wide range of professional requisite for the 2D & 3D designers.
                </p>
                <div className="mt-auto">
                  <Link to="/products/cadmax-tutorial" className="inline-flex items-center justify-center w-10 h-10 text-blue-600 hover:text-blue-800 font-medium hover:bg-gray-100 rounded-full transition-all duration-300">
                    
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 3 - CadMAX Tutorial [Hindi] */}
            <div className="flex flex-col bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
              <div className="h-48 bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
                <FontAwesomeIcon icon={faLanguage} className="text-white text-5xl" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">CadMAX Tutorial [Hindi]</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  कैडमैक्स ट्यूटोरियल कैड सॉफ्टवेअर की प्रायोगिक उपयोगिता के साथ व्यापक विशेषज्ञता उपलब्ध कराते हैं।
                </p>
                <div className="mt-auto">
                  <Link to="/products/cadmax-hindi" className="inline-flex items-center justify-center w-10 h-10 text-blue-600 hover:text-blue-800 font-medium hover:bg-gray-100 rounded-full transition-all duration-300">
                    
                  </Link>
                </div>
              </div>
            </div>

            {/* Second Row */}
            {/* Product 4 - Rendering Engine 2010 */}
            <div className="flex flex-col bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
              <div className="h-48 bg-gradient-to-r from-yellow-500 to-orange-600 flex items-center justify-center">
                <FontAwesomeIcon icon={faCube} className="text-white text-5xl" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Rendering Engine 2010</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  A plug-in software that can be additively used with 3D max, providing superior look and feel to the 3D renderings.
                </p>
                <div className="mt-auto">
                  <Link to="/products/rendering-engine" className="inline-flex items-center justify-center w-10 h-10 text-blue-600 hover:text-blue-800 font-medium hover:bg-gray-100 rounded-full transition-all duration-300">
                    
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 5 - Arch Studio */}
            <div className="flex flex-col bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
              <div className="h-48 bg-gradient-to-r from-red-500 to-pink-600 flex items-center justify-center">
                <FontAwesomeIcon icon={faBuilding} className="text-white text-5xl" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Arch Studio</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  We got you covered with Arch Studio 2 DVD's library enthused with the archetype collection for the architectural sector.
                </p>
                <div className="mt-auto">
                  <Link to="/products/arch-studio" className="inline-flex items-center justify-center w-10 h-10 text-blue-600 hover:text-blue-800 font-medium hover:bg-gray-100 rounded-full transition-all duration-300">
                    
                  </Link>
                </div>
              </div>
            </div>

            {/* Product 6 - Best of Architects */}
            <div className="flex flex-col bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 h-full">
              <div className="h-48 bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center">
                <FontAwesomeIcon icon={faAward} className="text-white text-5xl" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Best of Architects</h3>
                <p className="text-gray-600 mb-6 flex-grow">
                  The first of its-kind product, providing innumerous ideas, concepts and opportunities in the world of design, limited only by your imagination.
                </p>
                <div className="mt-auto">
                  <Link to="/products/best-architects" className="inline-flex items-center justify-center w-10 h-10 text-blue-600 hover:text-blue-800 font-medium hover:bg-gray-100 rounded-full transition-all duration-300">
                    
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-br from-blue-50 to-gray-50 py-20" ref={statsRef}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="p-8 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-3">
                  {stat.value}
                  {index < 3 ? '+' : ''}
                </div>
                <div className="text-lg font-medium text-gray-700">
                  {stat.label}
                </div>
                <div className="mt-4 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 w-1/3 mx-auto rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Autocad 3D Max Tutorial Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:justify-between">
            <div className="lg:w-1/2 lg:pr-12 mb-10 lg:mb-0">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-6">
                Multilingual Autocad & 3D Max Tutorial
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                A comprehensive Autocad and 3D Max Tutorial offering wide expertise with the practical applicability of CAD Software. Gain insights into real-world projects & companies, learn how to utilize the software in a commercial environment, and conquer associated challenges efficiently.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                This is what we focus on, this is what our CadMAX is designed for.
              </p>
              <Link 
                to="/tutorials/cadmax" 
                className="inline-flex items-center px-8 py-3 text-base font-medium text-black border-2 border-black rounded-full hover:bg-black hover:text-white transition-all duration-300"
              >
                Read More
                <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>
            <div className="lg:w-1/2">
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <div className="aspect-w-16 aspect-h-9">
                  <img 
                    src="/assets/homeimg/AutoCad.png" 
                    alt="Autocad 3D Max Tutorial" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80';
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-2">Professional Training</h3>
                    <p className="text-blue-200">From beginners to advanced users</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Industries Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-6">
              Our Industries
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Serving with economy all over the country AbsIT is providing its services to a wide spectrum. Our motto is to serve our clients with the best of quality and that too cost effectively. As a software development company we have huge opportunity of expansion and diversification.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Education */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <FontAwesomeIcon icon={faGraduationCap} className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-center mb-3">Education</h3>
              <p className="text-gray-600 text-sm">
                Education gives us the knowledge of the world around us. It develops in us a perspective of looking at life. It helps us build opinions and have points of view on everything in life. People debate over the subject of whether education is the only thing that gives knowledge.
              </p>
            </div>

            {/* Architecture */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <FontAwesomeIcon icon={faBuilding} className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-center mb-3">Architecture</h3>
              <p className="text-gray-600 text-sm">
                As a process, architecture is the activity of designing and constructing buildings and other physical structures by a person or a computer, primarily to provide shelter. A wider definition often includes the design of the total built environment.
              </p>
            </div>

            {/* Marketing */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <FontAwesomeIcon icon={faChartLine} className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-center mb-3">Marketing</h3>
              <p className="text-gray-600 text-sm">
                Marketing is defined by the American Marketing Association as the activity, set of institutions, and processes for creating, communicating, delivering, and exchanging offerings that have value for customers, clients, partners, and society at large.
              </p>
            </div>

            {/* Hospitality */}
            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <FontAwesomeIcon icon={faUtensils} className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold text-center mb-3">Hospitality</h3>
              <p className="text-gray-600 text-sm">
                Technological advancement in hospitality is moving nearly at the speed of light. Taking advantage of the growth in online spending, restaurateurs are saving time and money by employing digital menus developed for palm devices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Culture Section */}
      <section className="relative py-20 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(/assets/homeimg/ourculture.jpg)' }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white sm:text-4xl mb-6">Our Culture</h2>
          </div>
          <div className="prose prose-lg text-white max-w-none">
            <p className="mb-4">
              Every component of the corporate culture needs to underpin what is required from all stakeholders in order to realize the strategic goals. There must be a reinforcing stream of communications. All the actions in the organization need to translate into the cultural realities.
            </p>
            <p className="mb-4">
              A culture can be created or reinforced through the use of socialization. Avenues for socialization abound in functions like selection, placement on the job, job mastery, the measurement and rewarding of performance, and recognition and promotion.
            </p>
            <p>
              Reinforcing a culture can emerge through the stories told and the folklore propagated and, most importantly, through the adherence to chosen important values...
            </p>
            <div className="mt-8 text-center">
              <Link 
                to="/culture"
                className="inline-flex items-center px-8 py-3 text-base font-medium text-white border-2 border-white rounded-full hover:bg-white/10 transition-all duration-300"
              >
                Read More
                <svg className="ml-2 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;