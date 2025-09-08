import React from 'react';
import { Link as RouterLink, Outlet } from 'react-router-dom';
import { FaHotel, FaUtensils, FaConciergeBell, FaWifi, FaUserTie, FaTabletAlt } from 'react-icons/fa';

const Hospitality = () => {
  const services = [
    {
      name: 'Property Management',
      description: 'Comprehensive systems to manage reservations, room assignments, and guest services efficiently.',
      icon: FaHotel,
    },
    {
      name: 'Restaurant Solutions',
      description: 'Integrated POS and management systems for restaurants, bars, and room service operations.',
      icon: FaUtensils,
    },
    {
      name: 'Guest Experience',
      description: 'Digital concierge services and automated guest communication for personalized experiences.',
      icon: FaConciergeBell,
    },
    {
      name: 'Connectivity',
      description: 'High-speed, secure WiFi solutions tailored for high-density hospitality environments.',
      icon: FaWifi,
    },
  ];


  return (
    <div className="min-h-screen bg-white">
      <Outlet />
      
      {/* Hero Section with HiTech GIF */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-8 lg:mb-0">
              <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl lg:text-6xl mb-6">
                Hospitality Solutions
              </h1>
              <p className="text-xl text-gray-600">
                Elevating guest experiences through innovative technology and exceptional service solutions
              </p>
            </div>
            <div className="relative w-full max-w-lg h-80 lg:h-96 mx-auto group">
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-amber-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-red-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 group-hover:opacity-100 transition-all duration-700 delay-100"></div>
              
              {/* Main glass card */}
              <div className="relative h-full w-full bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-100/30 to-red-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Image container */}
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src="/assets/gif/HiTech.gif"
                    alt="Hospitality Technology Solutions"
                    className="w-full h-full object-cover transform transition-all duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <h3 className="text-xl font-bold mb-1">Guest Experience</h3>
                    <p className="text-sm text-white/80">Redefining hospitality technology</p>
                  </div>
                </div>
                
                {/* Decorative border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-white/20 pointer-events-none"></div>
              </div>
              
              {/* Floating dot elements */}
              <div className="absolute -top-2 -right-2 w-3 h-3 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300"></div>
              <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-500"></div>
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
                Redefining Hospitality
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                In today's competitive hospitality landscape, delivering exceptional guest experiences 
                is more important than ever. Our solutions are designed to help you exceed guest 
                expectations while streamlining operations and maximizing revenue.
              </p>
              <p className="mt-4 text-lg text-gray-600">
                From boutique hotels to large resorts, our technology solutions scale to meet your 
                specific needs, ensuring seamless integration with your existing systems and processes.
              </p>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="space-y-10">
                {services.map((service, index) => (
                  <div key={index} className="flex">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-amber-500 text-white">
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

      {/* Technology Trends Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Hospitality Technology Trends
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              Embracing innovation to enhance guest experiences and operational efficiency
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Card 1: Technological Advancement */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-6 mx-auto">
                <FaWifi className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                Rapid Technological Growth
              </h3>
              <p className="text-gray-600">
                Technological advancement in hospitality is moving nearly at the speed of light, transforming how we deliver exceptional guest experiences and streamline operations.
              </p>
            </div>

            {/* Card 2: Online Spending */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-6 mx-auto">
                <FaUtensils className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                Digital Transformation
              </h3>
              <p className="text-gray-600">
                Taking advantage of the growth in online spending, restaurateurs are saving time and resources while enhancing customer satisfaction through digital solutions.
              </p>
            </div>

            {/* Card 3: Digital Menus */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-amber-100 text-amber-600 mb-6 mx-auto">
                <FaTabletAlt className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                Smart Menu Solutions
              </h3>
              <p className="text-gray-600">
                Money by employing digital menus developed for palm devices, reducing costs and improving order accuracy while providing a modern dining experience.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hi-Tech Digital Dining Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-8 text-center">
            Hi-Tech Digital Dining
          </h2>
          <div className="prose prose-lg text-gray-600 space-y-6 max-w-3xl mx-auto">
            <p>
              Hi-Tech Digital Dining strengthens the brand image by bringing a hi-tech and upgraded feeling to the industry, serving as a perfect way to enhance customer loyalty.
            </p>
            <p>
              It ensures consistent quality of customer service at a faster turnaround time, leading to higher earnings. Digital menus can be installed in various settings, including conference halls and for room services, effectively expanding the area of service.
            </p>
            <p>
              There are numerous advantages for brands to integrate digital functions into their operations, including gaining better access to client relationships and valuable data insights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hospitality;