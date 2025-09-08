import React from 'react';

const CadMaxTutorial = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">CadMax Tutorial</h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Master the art of architectural design with our comprehensive CadMax tutorials. Learn to create precise 2D drawings and 3D models with professional techniques and workflows.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">What You'll Learn</h2>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start">
                <svg className="h-6 w-6 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Essential tools and commands for architectural drafting</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Creating precise 2D floor plans and elevations</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>3D modeling techniques for architectural visualization</span>
              </li>
              <li className="flex items-start">
                <svg className="h-6 w-6 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Tips and tricks from industry professionals</span>
              </li>
            </ul>
          </div>

          <div className="h-full group perspective-1000">
            <div className="relative w-full h-full transition-all duration-700 group-hover:rotate-y-6 group-hover:rotate-x-2 group-hover:scale-[1.02] transform-style-preserve-3d">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl transform translate-z-0">
                <div className="absolute inset-0.5 bg-white rounded-xl p-1.5">
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-gray-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/70 to-indigo-50/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <img 
                      src="/assets/gif/CadMax.gif" 
                      alt="CadMax Tutorial Preview" 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>
                <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-blue-500/10 rounded-full transform translate-z-0 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-indigo-500/10 rounded-full transform translate-z-0 group-hover:scale-110 transition-transform duration-500 delay-100"></div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-indigo-500/5 rounded-2xl transform translate-z-[-1px] group-hover:translate-z-[-2px] transition-transform duration-700"></div>
            </div>
          </div>
        </div>

        {/* New Courses Section */}
        <div className="mt-20 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Comprehensive CAD Courses</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* AutoCAD 2D Card */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/cadMax1.png" 
                  alt="AutoCAD 2D" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">AutoCAD 2D</h3>
                <p className="text-gray-600">
                  Designed for Beginners that needs creative easy to follow instructions in order to enable them to work at a professional platform.
                </p>
              </div>
            </div>

            {/* AutoCAD 3D Card */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/cadMax2.png" 
                  alt="AutoCAD 3D" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">AutoCAD 3D</h3>
                <p className="text-gray-600">
                  Enhances your 3D Modeling quality & quickly master the skills required to work in a commercial environment.
                </p>
              </div>
            </div>

            {/* 3D Max Card */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/cadMax3.png" 
                  alt="3D Max" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">3D Max</h3>
                <p className="text-gray-600">
                  Learn comprehensive 3D exterior leveraging impact of sunlight, artificial light, shadows, camera and all about rendering process.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* New Sections */}
        <div className="mt-20 max-w-6xl mx-auto space-y-16">
          {/* Section 1 */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Architectural Sector</h2>
            <div className="prose text-gray-600">
              <p>
                Architectural sector is one of the most booming sectors offering a wide range of professional requisite for the 2D & 3D designers, and among the designing software's AutoCAD leads the industry. AutoCAD package is widely used for design, drafting & management of a large range of civil engineering & architectural projects including building plans, site development, civil work detail drawings while 3D Max dynamic engineering model enables you to explore conceptual proposals and complete final designs much faster greatly reducing the time it takes to implement design changes and evaluate multiple scenarios.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">AutoCAD 2D Designing</h2>
            <div className="prose text-gray-600">
              <p>
                AutoCAD 2D designing is widely used for design, drafting, and management of a large range of civil engineering and architectural projects including building plans, site development, civil designing. AutoCAD 2D dynamic engineering model enables you to explore conceptual proposals and complete final designs much faster greatly reducing the time it takes to implement design changes and evaluate multiple scenarios. CadMAX AutoCAD 2D tutorial is produced with the beginner in mind and offers an intuitive means to quickly master the program.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">AutoCAD 3D Modeling</h2>
            <div className="prose text-gray-600">
              <p>
                AutoCAD 3D modeling is widely used for the development designing and drafting of Landscape Drawing or Structural Steel Detailing of Commercial and residential Projects, along with the interior 3D specifications to transform the life in the Blueprints. 3D modeling tutorial will support to enhance the 3D modeling quality and quickly master the skills required to work in a commercial environment. Learn how to simplify your workflow and increase your productivity using tips and techniques of the process.
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose CadMAX Tutorial?</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow h-full flex flex-col">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">CadMAX Tutorial</h3>
              <p className="text-gray-600 flex-grow">
                CadMAX tutorial offers a wide expertise with the practical applicability of the CAD Software, giving an insight of the real world projects & companies, how to utilize the software in a commercial environment.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow h-full flex flex-col">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Fully Responsive</h3>
              <p className="text-gray-600 flex-grow">
                The CadMAX tutorials are effort of specialists who hold a firm footing in the practical utility of the application being taught. We very well know not only what to teach but also how to teach it.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow h-full flex flex-col">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">With New Developments</h3>
              <p className="text-gray-600 flex-grow">
                With new developments in the 3D technology over the horizon, much predictable 3D presentation of the edifices could be portrayed using 3D max, the near future promises even greater power.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CadMaxTutorial;