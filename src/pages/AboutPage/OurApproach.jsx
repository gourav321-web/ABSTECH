import React from 'react';

const OurApproach = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-black mb-12">
          Our Approach
        </h1>
        
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl transform rotate-1 group-hover:rotate-0 transition-all duration-500"></div>
              <div className="relative bg-white p-1.5 rounded-xl shadow-2xl transform -rotate-1 group-hover:rotate-0 transition-all duration-500">
                <img 
                  src="/assets/gif/approach.gif" 
                  alt="Our Approach in Action" 
                  className="w-full h-auto rounded-lg border-4 border-white shadow-inner"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-t-4 border-r-4 border-blue-500 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 border-b-4 border-l-4 border-purple-500 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            </div>
            
            <div className="lg:w-1/2">
              <p className="text-gray-700 text-lg leading-relaxed">
                Our approach combines innovative thinking with practical solutions to deliver exceptional results. 
                We focus on understanding your unique challenges and crafting tailored strategies that drive meaningful impact. 
                Through collaboration and cutting-edge technology, we turn ideas into reality with precision and excellence.
              </p>
            </div>
          </div>

          {/* Approach Items Section */}
          <div className="mt-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {/* Item 1 */}
              <div className="text-center">
                <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-6 flex items-center justify-center bg-gray-50">
                  <img 
                    src="/assets/aboutus/approachlogo1.jpg" 
                    alt="Reliable Team" 
                    className="w-24 h-24 object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Reliable and Qualified Team</h3>
                <p className="text-gray-600">
                  Our team consists of 25+ people that have 5 years of experience in real software development projects.
                </p>
              </div>

              {/* Item 2 */}
              <div className="text-center">
                <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-6 flex items-center justify-center bg-gray-50">
                  <img 
                    src="/assets/aboutus/approachlogo2.jpg" 
                    alt="Reasonable Cost" 
                    className="w-24 h-24 object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Reasonable Cost</h3>
                <p className="text-gray-600">
                  Being an Indian company, we offer services at very reasonable pricing, several times lower than that of the US, EU and other Indian companies.
                </p>
              </div>

              {/* Item 3 */}
              <div className="text-center">
                <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-6 flex items-center justify-center bg-gray-50">
                  <img 
                    src="/assets/aboutus/approachlogo3.jpg" 
                    alt="Customer Oriented" 
                    className="w-24 h-24 object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Customer Oriented Company</h3>
                <p className="text-gray-600">
                  We always fully understand your needs and fulfill them in the best way possible.
                </p>
              </div>

              {/* Item 4 */}
              <div className="text-center">
                <div className="w-28 h-28 rounded-full overflow-hidden mx-auto mb-6 flex items-center justify-center bg-gray-50">
                  <img 
                    src="/assets/aboutus/approachlogo4.jpg" 
                    alt="A to Z Solutions" 
                    className="w-24 h-24 object-cover rounded-full"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">A to Z Internet Solutions</h3>
                <p className="text-gray-600">
                  If you approach Absit, you will not need any other provider of IT solutions – we offer full-cycle software development from beginning to end.
                </p>
              </div>
            </div>
          </div>

          {/* Our Principles Section */}
          <div className="mt-24 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-black mb-8">
              Our Principles
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Absit is committed to Adhere to its three principles. With these principles, which are incorporated into the design of our software, we have coordinated and streamlined all our business processes worldwide.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              We believe that our customers get more from their information by using AbsIT's software and services and applying these principles. Many have already improved their ability to use information and IT as strategic assets and are now able to share data and processes, measure results for continuous improvement, align stakeholders, and communicate a single truth to all their constituents.
            </p>
          </div>

          {/* Our Skills Section */}
          <div className="mt-24 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-black mb-8">
              Our Skills
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Usually, most software development companies publish an extended list of tools and technologies that include nearly all known programming languages. We at Absit do not intend to use all the available technologies. We claim that we specialize in Mobile and Internet-related technologies.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              The question of technology is usually a concern of a service provider, and we always choose programming languages and technologies suitable to project size and budget. However, we are always attentive to all your requirements and wishes, including technological preferences. For bigger and medium projects, we prefer Java or Microsoft .Net technologies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurApproach;