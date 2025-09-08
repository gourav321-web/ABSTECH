import React from 'react';

const Diversity = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-black mb-12">
          Diversity & Inclusion
        </h1>
        
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
            <div className="lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl transform rotate-1 group-hover:rotate-0 transition-all duration-500"></div>
              <div className="relative bg-white p-1.5 rounded-xl shadow-2xl transform -rotate-1 group-hover:rotate-0 transition-all duration-500">
                <img 
                  src="/assets/gif/Diversity.gif" 
                  alt="Diversity and Inclusion at Absit" 
                  className="w-full h-auto rounded-lg border-4 border-white shadow-inner"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-t-4 border-r-4 border-green-500 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 border-b-4 border-l-4 border-teal-500 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Commitment to Diversity</h2>
                <p className="text-gray-600">
                  At Absit, we believe that diversity drives innovation. We are committed to fostering an inclusive environment where everyone feels valued, respected, and empowered to bring their authentic selves to work.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Equal Opportunity</h3>
                  <p className="text-gray-600">
                    We provide equal opportunities for all employees and applicants, ensuring a workplace free from discrimination and bias.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Inclusive Culture</h3>
                  <p className="text-gray-600">
                    We cultivate an environment where diverse perspectives are celebrated and everyone has the opportunity to grow and succeed.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* New Three Paragraphs Section */}
          <div className="mt-16 max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Paragraph 1 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-blue-500">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Unity in Diversity</h3>
                </div>
                <p className="text-gray-600">
                  India is known for its diverse culture and traditions. For ages unity in diversity has been India's etho and so with our company.
                </p>
              </div>

              {/* Paragraph 2 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-green-500">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Equal Opportunity</h3>
                </div>
                <p className="text-gray-600">
                  As per Equal employment opportunity (EEO) laws make it illegal for employers to discriminate against an employee or potential employee in certain workplaces.
                </p>
              </div>

              {/* Paragraph 3 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-purple-500">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Constitutional Safeguards</h3>
                </div>
                <p className="text-gray-600">
                  Indian constitution encapsulates social safeguard measures for all citizens of India in Article 15 and Article 16. Article 15 mandates prohibition of discrimination.
                </p>
              </div>
            </div>
          </div>

          {/* New Diversity Section */}
          <div className="mt-16 max-w-6xl mx-auto px-4">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Diversity</h2>
              <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-8 rounded-full"></div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                AbsIT seeks to build a climate that welcomes, celebrates, and promotes respect for the entire human race. In our commitment to diversity, we welcome people from all backgrounds and seek to include knowledge and values from various cultures.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                The concept and dimensions of diversity are advanced and incorporated into every aspect of the organization. Dimensions of diversity include, but are not limited to, the following: race, ethnicity, religious belief, sexual orientation, sex/gender, disability, socioeconomic status, cultural orientation, national origin, and age.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Diversity helps us meet and exceed our customers' needs and remain competitive in the marketplace.
              </p>
            </div>
          </div>

          {/* New Three Image Cards Section */}
          <div className="mt-20 max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Commitment to Workplace Diversity</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:-translate-y-2">
                <div className="h-48 overflow-hidden">
                  <img 
                    src="/assets/aboutus/diversity1.png" 
                    alt="Workplace Diversity" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Understanding Diversity</h3>
                  <p className="text-gray-600">
                    Workplace diversity refers to the variety of differences between people in an organization. That sounds simple, but diversity encompasses race, gender, ethnic group, age, personality, cognitive style, tenure, organizational function, education, background and more.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:-translate-y-2">
                <div className="h-48 overflow-hidden">
                  <img 
                    src="/assets/aboutus/divercity2.png" 
                    alt="Global Perspective" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Global Service</h3>
                  <p className="text-gray-600">
                    A diverse collection of skills and experiences (e.g., languages, cultural understanding) allows a company to provide service to customers on a global basis.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-transform duration-300 hover:-translate-y-2">
                <div className="h-48 overflow-hidden">
                  <img 
                    src="/assets/aboutus/divercity3.png" 
                    alt="Innovation through Diversity" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Innovation & Growth</h3>
                  <p className="text-gray-600">
                    A diverse workforce that feels comfortable communicating varying points of view provides a larger pool of ideas and experiences. The organization can draw from that pool to meet business strategy needs and the needs of customers more effectively.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Diversity;