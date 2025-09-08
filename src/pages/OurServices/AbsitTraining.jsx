import React from 'react';

const AbsitTraining = () => {
  return (
    <div className="bg-gray-50">

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        
        <div className="max-w-6xl mx-auto">
          {/* Hero Section with Image */}
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-16 bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="lg:w-1/2 p-8">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Absit Training</h2>
              <p className="text-lg text-gray-600">
                Empowering professionals with cutting-edge skills and knowledge through our comprehensive training programs.
              </p>
            </div>
            <div className="lg:w-1/2 h-80 lg:h-96 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-teal-400 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative w-full h-full bg-white p-1.5 rounded-xl shadow-lg">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-teal-50/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <img 
                    src="/assets/gif/Training.gif" 
                    alt="Absit Training Programs" 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100"></div>
                <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150"></div>
              </div>
            </div>
          </div>
          
          {/* Industrial Training Section */}
          <div className="mb-20 bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Industrial Training for IT Graduates</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto"></div>
              </div>
              
              <div className="prose prose-lg max-w-4xl mx-auto text-gray-600">
                <p className="mb-6">
                  Absit, Indore based leading IT Company has been providing one to six months Industrial Training to M. Tech, B.Tech, ME, BE and MCA Students since 2003, which is a part of their Graduate/Post Graduate Degree Programmes. Most students waste their precious time meant to get hand on experience on the latest technologies either joining training institutes or non-software development companies.
                </p>
                <p>
                  Absit will provide you an opportunity to work with the team of software people, under the guidance of developers, researchers & project managers. The training includes both class room training and once you learn the language and database, you will put on the project. Our core focus is to make the students well verse with the different cycles of software development and to provide them hands on experience on LIVE PROJECTS.
                </p>
              </div>
            </div>
          </div>

          {/* Training Curriculum Section */}
          <div className="mb-20 bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Training Curriculum</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto"></div>
              </div>
              
              <div className="prose prose-lg max-w-4xl mx-auto text-gray-600">
                <p className="mb-6">
                  Industrial Training is a paid training. Absit will charge <span className="font-semibold text-gray-800">Rs. 10,000</span> for the candidates who bring their laptops during the training and <span className="font-semibold text-gray-800">Rs. 20,000</span> to those who join without laptops.
                </p>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                  <p className="text-yellow-700">
                    <span className="font-semibold">Important:</span> There are only 40 seats available in a single batch. Selection is purely on first come first serve basis.
                  </p>
                </div>
                <p className="font-medium">
                  Interested candidates are required to contact at our office immediately along with:
                </p>
                <ul className="list-disc pl-6 mb-6 space-y-2">
                  <li>Resume</li>
                  <li>Training Letter from Institute</li>
                  <li>Identity Proof</li>
                </ul>

                <div className="mt-10 bg-gray-50 p-6 rounded-xl border border-gray-200">
                  <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">Technologies We Cover</h3>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Web Development */}
                    <div className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                        <svg className="w-5 h-5 text-blue-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        Web Development
                      </h4>
                      <ul className="space-y-2 text-gray-600">
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                          ASP.NET MVC
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                          PHP
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                          Bootstrap
                        </li>
                      </ul>
                    </div>

                    {/* Mobile Development */}
                    <div className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                        <svg className="w-5 h-5 text-purple-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                        </svg>
                        Mobile Development
                      </h4>
                      <ul className="space-y-2 text-gray-600">
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                          Xamarin
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                          React Native
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                          React JS
                        </li>
                      </ul>
                    </div>

                    {/* Programming Languages */}
                    <div className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                        <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                        Programming Languages
                      </h4>
                      <ul className="space-y-2 text-gray-600">
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                          C#.Net
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                          VB.Net
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                          Java, C, C++
                        </li>
                      </ul>
                    </div>

                    {/* Databases */}
                    <div className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                        <svg className="w-5 h-5 text-yellow-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                          <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                        </svg>
                        Databases
                      </h4>
                      <ul className="space-y-2 text-gray-600">
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2"></span>
                          Microsoft SQL Server
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2"></span>
                          MySQL
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-2"></span>
                          Oracle, XML
                        </li>
                      </ul>
                    </div>

                    {/* Designing Tools */}
                    <div className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                        <svg className="w-5 h-5 text-pink-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 0v12h8V4H6z" clipRule="evenodd" />
                        </svg>
                        Designing Tools
                      </h4>
                      <ul className="space-y-2 text-gray-600">
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-pink-500 rounded-full mr-2"></span>
                          CSS
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-pink-500 rounded-full mr-2"></span>
                          Dreamweaver
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-pink-500 rounded-full mr-2"></span>
                          JavaScript
                        </li>
                      </ul>
                    </div>

                    {/* System Architecture */}
                    <div className="bg-white p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                        <svg className="w-5 h-5 text-indigo-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10a1 1 0 01-1.64 0l-7-10A1 1 0 014 7h4V2a1 1 0 01.7-.954l4-1z" clipRule="evenodd" />
                        </svg>
                        System Architecture
                      </h4>
                      <ul className="space-y-2 text-gray-600">
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></span>
                          MVC Architecture
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></span>
                          Enterprise Architect
                        </li>
                        <li className="flex items-center">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full mr-2"></span>
                          Rational Rose
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Our Lab Section */}
                <div className="mt-16">
                  <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl">
                    <div className="text-center mb-10">
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Lab</h2>
                      <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto mb-8"></div>
                    </div>
                    
                    <div className="prose prose-lg max-w-4xl mx-auto text-gray-600">
                      <p className="mb-6">
                        <span className="font-semibold text-gray-800">.NET programming division</span> has deep expertise in many mature and emerging technologies. It takes pride in the integrated training program it has developed to continually enhance and embrace new skills. Absit provides specialized training programs in .NET & J2EE domain targeting engineers and system professionals.
                      </p>
                      
                      <div className="bg-blue-50 p-6 rounded-lg my-8 border-l-4 border-blue-500">
                        <div className="flex">
                          <div className="flex-shrink-0">
                            <svg className="h-8 w-8 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div className="ml-3">
                            <h3 className="text-lg font-medium text-blue-800">State-of-the-Art Facilities</h3>
                            <p className="mt-2 text-blue-700">
                              Training is supported through our dedicated state-of-art laboratories and industrial experts all chosen to equip you with latest cutting-edge emerging technologies.
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <p>
                        Our direct links with market mean that our programs are up to date and grounded in real industry needs- supporting our commitment that trainees from our facility are amongst the most employable in industry.
                      </p>
                      
                      <div className="mt-10 grid md:grid-cols-2 gap-8">
                        <div className="bg-gray-50 p-6 rounded-lg">
                          <h4 className="font-semibold text-lg text-gray-800 mb-3 flex items-center">
                            <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Key Features
                          </h4>
                          <ul className="space-y-2 mt-3">
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>Modern computer labs with latest hardware</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>Licensed software and development tools</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>High-speed internet connectivity</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-green-500 mr-2">✓</span>
                              <span>Comfortable and ergonomic workstations</span>
                            </li>
                          </ul>
                        </div>
                        
                        <div className="bg-gray-50 p-6 rounded-lg">
                          <h4 className="font-semibold text-lg text-gray-800 mb-3 flex items-center">
                            <svg className="w-5 h-5 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                              <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                            </svg>
                            Learning Environment
                          </h4>
                          <ul className="space-y-2 mt-3">
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Industry-experienced instructors</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Hands-on project-based learning</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Regular industry interaction</span>
                            </li>
                            <li className="flex items-start">
                              <span className="text-blue-500 mr-2">•</span>
                              <span>Practical exposure to real-world scenarios</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Why Training at Absit Section */}
                <div className="mt-20 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                  <div className="p-8 md:p-12">
                    <div className="max-w-4xl mx-auto text-center">
                      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Why Training at Absit?</h2>
                      <div className="w-24 h-1 bg-gray-300 mx-auto mb-10"></div>
                      
                      <div className="bg-gray-50 p-8 rounded-xl text-center border border-gray-100">
                        <div className="text-6xl text-gray-200 font-serif mb-6">"</div>
                        <p className="text-xl text-gray-700 leading-relaxed mb-8">
                          <span className="font-semibold text-gray-900">Excellence and Integrity</span> is the motto of ABSIT, derived from the principle of <span className="italic">Magis</span> – ever greater, ever better, excellence. This means we are not only concentrating on knowledge development but also on spiritual and social development. This integral and value based formation should impel a person to be an innovative, competent and creative leader.
                        </p>
                        <div className="text-6xl text-gray-200 font-serif transform rotate-180">"</div>
                      </div>
                      
                      <div className="mt-12 grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-2">Holistic Development</h4>
                          <p className="text-gray-600 text-sm">Balancing technical skills with personal and spiritual growth</p>
                        </div>
                        
                        <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-2">Industry Relevance</h4>
                          <p className="text-gray-600 text-sm">Curriculum designed to meet current industry demands</p>
                        </div>
                        
                        <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
                          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                          </div>
                          <h4 className="text-lg font-semibold text-gray-800 mb-2">Community Focus</h4>
                          <p className="text-gray-600 text-sm">Building leaders who contribute to society</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Training Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Technical Training */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Technical Training</h3>
              <p className="text-gray-600 mb-4">
                Master the latest technologies and tools with our hands-on technical training programs.
              </p>
              <a href="#" className="text-blue-600 font-medium hover:underline inline-flex items-center">
                Learn More
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
            
            {/* Soft Skills Development */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-green-500">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Soft Skills Development</h3>
              <p className="text-gray-600 mb-4">
                Enhance your interpersonal and professional skills to excel in today's workplace.
              </p>
              <a href="#" className="text-blue-600 font-medium hover:underline inline-flex items-center">
                Explore Programs
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>

            {/* Certification Courses */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-purple-500">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Certification Courses</h3>
              <p className="text-gray-600 mb-4">
                Get industry-recognized certifications to boost your career prospects.
              </p>
              <a href="#" className="text-blue-600 font-medium hover:underline inline-flex items-center">
                View Certifications
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AbsitTraining;