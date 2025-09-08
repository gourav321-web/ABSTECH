import React from 'react';

const Culture = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-black mb-12">
          Our Culture
        </h1>
        
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
            <div className="lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl transform rotate-1 group-hover:rotate-0 transition-all duration-500"></div>
              <div className="relative bg-white p-1.5 rounded-xl shadow-2xl transform -rotate-1 group-hover:rotate-0 transition-all duration-500">
                <img 
                  src="/assets/gif/Culture.gif" 
                  alt="Our Culture in Action" 
                  className="w-full h-auto rounded-lg border-4 border-white shadow-inner"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-t-4 border-r-4 border-blue-500 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              <div className="absolute -top-4 -left-4 w-16 h-16 border-b-4 border-l-4 border-purple-500 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Collaborative Environment</h2>
                <p className="text-gray-600">
                  We foster a culture of teamwork, open communication, and mutual respect where every voice is valued and heard.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Growth</h3>
                  <p className="text-gray-600">
                    We encourage continuous learning and professional development through mentorship and training programs.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Diversity</h3>
                  <p className="text-gray-600">
                    We celebrate diverse perspectives and maintain inclusive practices that drive innovation.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-black mb-6">
              Our Culture
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Basically, organizational culture is the personality of the organization. Culture is comprised of the assumptions, values, norms and tangible signs (artifacts) of organization members and their behaviors. Members of an organization soon come to sense the particular culture of an organization. Culture is one of those terms that's difficult to express distinctly, but everyone knows it when they sense it.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-12">
              Corporate culture can be looked at as a system. Inputs include feedback from, e.g., society, professions, laws, stories, heroes, values on competition or service, etc. The process is based on our assumptions, values and norms, e.g., our values on money, time, facilities, space and people.
            </p>

            {/* Three Cards Section */}
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              {/* Card 1 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-10 h-10 text-blue-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-center text-gray-800 mb-4">Our People, Our Strength</h3>
                <p className="text-gray-600 text-center">
                  As Absit has grown and developed as a company, we realized that the most important asset we have is our people – the team. We say that Absit is not just a company – it is a community that consists of our management, employees, partners, and even our families.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10a1 1 0 01-1.64 0l-7-10A1 1 0 014 7h4V2a1 1 0 011.3-.954z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-center text-gray-800 mb-4">Shared Vision</h3>
                <p className="text-gray-600 text-center">
                  Our culture at AbsIT is concerned with the development of coherent view points which bring a cumulative effect to otherwise isolated experience of a group making them feel special yet allowing others to have parallel experience.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-10 h-10 text-purple-600" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-center text-gray-800 mb-4">Inspired Leadership</h3>
                <p className="text-gray-600 text-center">
                  We don't lead our employees by plans and evaluations, indeed we create inspiration, self respect, a sense of ownership and excitement. We supply them with shared vision and inspire them to achieve more than they may ever dream possible.
                </p>
              </div>
            </div>

            {/* Our Community Section */}
            <div className="mt-24 max-w-6xl mx-auto">
              <div className="flex flex-col lg:flex-row gap-12 items-center">
                <div className="lg:w-1/2 order-2 lg:order-1">
                  <h2 className="text-3xl font-bold text-black mb-6">Our Community</h2>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6">
                    Our community lives an interesting and bright life. To constantly improve services and solutions and thus to increase success of partners and customers, Absit pays special attention to the education of our employees.
                  </p>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    One of the most important aspects of our educational program is the Absit Training Centre where every employee, regardless of his or her position, can get additional knowledge, experience new technologies, and improve his or her skills.
                  </p>
                </div>
                <div className="lg:w-1/2 order-1 lg:order-2 relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl transform rotate-1 group-hover:rotate-0 transition-all duration-500"></div>
                  <div className="relative bg-white p-1.5 rounded-xl shadow-2xl transform -rotate-1 group-hover:rotate-0 transition-all duration-500">
                    <img 
                      src="/assets/gif/Community.gif" 
                      alt="Our Community in Action" 
                      className="w-full h-auto rounded-lg border-4 border-white shadow-inner"
                    />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-20 h-20 border-t-4 border-r-4 border-blue-500 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                  <div className="absolute -top-4 -left-4 w-16 h-16 border-b-4 border-l-4 border-purple-500 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Culture;