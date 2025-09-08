import React, { useEffect } from 'react';

const Employees = () => {
  useEffect(() => {
    document.title = 'Employee Resources | Absit';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with GIF */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-8 lg:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Team</h1>
              <div className="w-24 h-1 bg-green-600 mb-8"></div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                At Absit, our employees are our greatest asset. We pride ourselves on fostering a collaborative and innovative work environment where every team member can thrive and grow both personally and professionally.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our diverse team of talented professionals brings together a wealth of knowledge and experience, driving our company's success through creativity, dedication, and a shared commitment to excellence.
              </p>
            </div>
            <div className="relative w-full h-80 lg:h-96 group">
              {/* Floating cards background effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 transform rotate-1 group-hover:rotate-0 transition-transform duration-500"></div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 transform -rotate-2 group-hover:rotate-0 transition-transform duration-700"></div>
              
              {/* Main card */}
              <div className="relative h-full w-full bg-white rounded-2xl shadow-xl overflow-hidden border-8 border-white transform transition-all duration-700 group-hover:shadow-2xl group-hover:-translate-y-1">
                {/* Image with gradient overlay */}
                <div className="relative h-full w-full overflow-hidden">
                  <img 
                    src="/assets/gif/Employees.gif" 
                    alt="Our Team at Work" 
                    className="w-full h-full object-cover transform transition-all duration-1000 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-4 right-4 w-3 h-3 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-all duration-1000 delay-300"></div>
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-1 bg-white/50 rounded-full transform scale-x-0 group-hover:scale-x-100 origin-center transition-transform duration-500 delay-200"></div>
                  
                  {/* Text overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-2xl font-bold text-white mb-1">Our Team</h3>
                    <p className="text-sm text-white/80 font-medium">Working together, growing together</p>
                  </div>
                </div>
                
                {/* Corner accents */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-green-400 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-blue-400 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200"></div>
              </div>
              
              {/* Floating dots */}
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300"></div>
            </div>
          </div>
          
          {/* Work-Life Balance Section */}
          <div className="mt-16 bg-gray-50 rounded-xl p-8 md:p-12">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">At Absit</h2>
              <div className="w-20 h-1 bg-green-600 mb-8"></div>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                We strongly believe that employees feel satisfied when they have a good personal life as well. We conduct various work-life balancing programs that create productive work culture while minimizing the potential for tensions between work and other aspects of life.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Be it our cultural activities, new year celebrations or recreational activities filled with loads of fun and excitement, we have a number of invigorating work-life balancing programs that keep the energy level of our associates high.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Employees;