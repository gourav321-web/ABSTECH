import React from 'react';
import { Link as RouterLink, Outlet } from 'react-router-dom';
import { FaBullseye, FaChartLine, FaSearch, FaMobileAlt, FaEnvelope, FaUsers } from 'react-icons/fa';

const Marketing = () => {
  const services = [
    {
      name: 'Digital Strategy',
      description: 'Comprehensive digital marketing strategies tailored to your business goals and target audience.',
      icon: FaBullseye,
    },
    {
      name: 'Analytics & Reporting',
      description: 'Data-driven insights and performance tracking to measure and optimize your marketing ROI.',
      icon: FaChartLine,
    },
    {
      name: 'SEO & Content',
      description: 'Search engine optimization and content marketing to increase visibility and engagement.',
      icon: FaSearch,
    },
    {
      name: 'Social Media',
      description: 'Strategic social media management and advertising to build your brand and community.',
      icon: FaUsers,
    },
  ];


  return (
    <div className="min-h-screen bg-white">
      <Outlet />
      
      {/* Hero Section with Marketing GIF */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-8 lg:mb-0">
              <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl mb-6">
                Marketing Excellence
              </h1>
              <p className="text-xl text-gray-600">
                Data-driven marketing strategies that deliver measurable results and business growth
              </p>
            </div>
            <div className="relative w-full max-w-lg h-80 lg:h-96 mx-auto group">
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-pink-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 group-hover:opacity-100 transition-all duration-700 delay-100"></div>
              
              {/* Main glass card */}
              <div className="relative h-full w-full bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100/30 to-pink-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Image container */}
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src="/assets/gif/Marketing.gif"
                    alt="Marketing Strategies and Analytics"
                    className="w-full h-full object-cover transform transition-all duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <h3 className="text-xl font-bold mb-1">Digital Growth</h3>
                    <p className="text-sm text-white/80">Data-driven marketing solutions</p>
                  </div>
                </div>
                
                {/* Decorative border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-white/20 pointer-events-none"></div>
              </div>
              
              {/* Floating dot elements */}
              <div className="absolute -top-2 -right-2 w-3 h-3 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300"></div>
              <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-500"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="py-16 bg-white overflow-hidden lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Growth-Focused Marketing
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                In today's digital landscape, effective marketing requires a strategic approach that combines 
                creativity with data analysis. We help businesses of all sizes develop and execute marketing 
                strategies that drive real results.
              </p>
              <p className="mt-4 text-lg text-gray-600">
                Our team of marketing experts stays ahead of industry trends and algorithm changes to ensure 
                your business maintains a competitive edge in the digital space.
              </p>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="space-y-10">
                {services.map((service, index) => (
                  <div key={index} className="flex">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-500 text-white">
                        <service.icon className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg leading-6 font-medium text-gray-900">{service.name}</h3>
                      <p className="mt-2 text-base text-gray-600">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marketing Concepts Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Core Marketing Concepts
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              Understanding the fundamentals of modern marketing
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Card 1: Marketing Definition */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex justify-center mb-6">
                <img 
                  src="/assets/Industries/market1.png" 
                  alt="Marketing Definition"
                  className="h-32 w-auto object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                What is Marketing?
              </h3>
              <p className="text-gray-600">
                Marketing is defined by the American Marketing Association as the activity, set of institutions, and processes for creating, communicating, delivering, and exchanging offerings that have value for customers, clients, partners, and society at large.
              </p>
            </div>

            {/* Card 2: Marketing Evolution */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex justify-center mb-6">
                <img 
                  src="/assets/Industries/market2.png" 
                  alt="Marketing Evolution"
                  className="h-32 w-auto object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                Historical Perspective
              </h3>
              <p className="text-gray-600">
                The term developed from the original meaning which referred literally to going to market, as in shopping. Today, it encompasses a wide range of activities and strategies aimed at understanding and satisfying customer needs.
              </p>
            </div>

            {/* Card 3: Marketing Practice */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex justify-center mb-6">
                <img 
                  src="/assets/Industries/market3.png" 
                  alt="Marketing Practice"
                  className="h-32 w-auto object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                Modern Marketing Practice
              </h3>
              <p className="text-gray-600">
                Marketing practice tends to be seen as a creative industry, which includes advertising, distribution and selling. It is also concerned with anticipating the customers' future needs and wants, making it a dynamic and evolving field.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Marketing Influences Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-6">
            Marketing is Influenced
          </h2>
          <div className="prose prose-lg text-gray-600 space-y-4">
            <p>
              Marketing is influenced by many of the social sciences, particularly psychology, sociology, and economics. Anthropology is also a small, but growing influence. Market research underpins these activities. Through advertising, it is also related to many of the creative arts.
            </p>
            <p>
              The marketing literature is also infamous for re-inventing itself and its vocabulary according to the times and the culture.
            </p>
          </div>
        </div>
      </div>

      {/* Importance of Marketing Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-6">
            Importance of Marketing
          </h2>
          <div className="prose prose-lg text-gray-600 space-y-4">
            <p>
              We at Absit understand the importance of marketing your products to reach the masses. Absit provides its services which empower you to reach your goal.
            </p>
            <p>
              Absit SMSing facilitates you to market your products using the immense network of telecommunication while Msg Bar gives you the opportunity to target customers through WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketing;