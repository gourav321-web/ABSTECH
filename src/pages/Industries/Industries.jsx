import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const Industries = () => {
  const location = useLocation();
  const isNestedRoute = location.pathname !== '/industries';

  if (isNestedRoute) {
    return <Outlet />;
  }
  const industries = [
    {
      id: 1,
      name: 'Architecture & Construction',
      description: 'Innovative solutions for architects, builders, and construction firms to streamline design and project management.',
      icon: '🏗️',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      id: 2,
      name: 'Manufacturing',
      description: 'Advanced manufacturing solutions to optimize production, quality control, and supply chain management.',
      icon: '🏭',
      bgColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      id: 3,
      name: 'Education & Training',
      description: 'Comprehensive training programs and educational resources for professional development in design and technology.',
      icon: '🎓',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
    {
      id: 4,
      name: 'Interior Design',
      description: 'Transform spaces with cutting-edge interior design solutions and 3D visualization tools.',
      icon: '🏠',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-600'
    },
    {
      id: 5,
      name: 'Real Estate',
      description: 'Innovative property visualization and presentation tools for real estate professionals.',
      icon: '🏢',
      bgColor: 'bg-red-100',
      textColor: 'text-red-600'
    },
    {
      id: 6,
      name: 'Government & Infrastructure',
      description: 'Specialized solutions for urban planning, infrastructure development, and public sector projects.',
      icon: '🏛️',
      bgColor: 'bg-indigo-100',
      textColor: 'text-indigo-600'
    }
  ];


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div 
        className="relative h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(/assets/Industries/Ltdimg2.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Industries We Serve
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Delivering innovative solutions tailored to your industry's unique challenges
          </p>
        </div>
      </div>

      {/* Education Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Expertise
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Delivering specialized solutions across various sectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
            {industries.map((industry) => (
              <Link 
                to={`/industries/${industry.name.toLowerCase().replace(/\s+/g, '-')}`}
                key={industry.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100 w-full"
              >
                <div className="p-6 text-center h-full flex flex-col">
                  <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full text-4xl mb-4">
                    {industry.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{industry.name}</h3>
                  <p className="text-gray-600 flex-grow">
                    {industry.description}
                  </p>
                  <div className="mt-4">
                    <span className="inline-flex items-center text-blue-600 hover:text-blue-800">
                      Learn more
                      <svg className="ml-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Software Development Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Software Development Company</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                Serving with economy all over the country AbsIT is providing its services to a wide spectrum. Our motto is to serve our clients with the best of quality and that too cost effectively.
              </p>
              <p>
                As a software development company we have huge opportunity of expansion and diversification. Technology is the need of the day and everyone want to prosper by using the best of technology.
              </p>
              <p>
                Keeping all points and needs of common man, business and services in mind we always have designed the softwares which accelerates the business growth. We don't want ourselves to confine to one sector only, so we expand our software reaching business to different sector viz..
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Education Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Education</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                Education is important because it equips us with all that is needed to make our dreams come true. Education opens doors of brilliant career opportunities. It fetches better prospects in career and growth.
              </p>
              <p>
                Every employer of today requires his prospective employees to be well educated. He requires expertise. So, education becomes an eligibility criterion for employment into any sector of the industry. We are rewarded for exercising the expertise required for the field we venture.
              </p>
              <p>
                We are weighed in the market on the basis of our educational skills and how well we can apply them. Education is essential as it paves the path leading to disillusionment. It wipes out all the wrong beliefs in our minds. It helps create a clear picture of everything around us and we no more remain in confusion about the things we learn.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Architecture Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Architecture</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <div className="prose max-w-none text-gray-600 space-y-4">
              <p>
                Architectural works are perceived as cultural and political symbols and works of art. Historical civilizations are often known primarily through their architectural achievements. Such buildings as the pyramids of Egypt and the Roman Colosseum are cultural symbols, and are an important link in public consciousness, even when scholars have discovered much about a past civilization through other means.
              </p>
              <p>
                Cities, regions and cultures continue to identify themselves with (and are known by) their architectural monuments. We at Absit have expertise in developing products and offering services, which enhances & simplifies your work to limitless boundaries. We offer products like 3D Innovation, Archstudio, Best of Architects etc.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Business Sectors Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Business to Different Sectors</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Marketing */}
            <div className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 hover:-translate-y-1">
              <div className="p-6 text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-blue-100 group-hover:bg-blue-50 flex items-center justify-center transition-colors duration-300">
                  <span className="text-3xl transform group-hover:scale-110 transition-transform duration-300">📈</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Marketing</h3>
                <p className="text-gray-600">
                  Marketing is influenced by many of the social sciences, particularly psychology, sociology, and economics. Anthropology is also a small, but growing influence.
                </p>
              </div>
            </div>

            {/* Hospitality */}
            <div className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-200 hover:-translate-y-1">
              <div className="p-6 text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-green-100 group-hover:bg-green-50 flex items-center justify-center transition-colors duration-300">
                  <span className="text-3xl transform group-hover:scale-110 transition-transform duration-300">🏨</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Hospitality</h3>
                <p className="text-gray-600">
                  Technological advancement in hospitality is moving nearly at the speed of light. Taking advantage of are saving time and money by employing palm devices.
                </p>
              </div>
            </div>

            {/* Architecture */}
            <div className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200 hover:-translate-y-1">
              <div className="p-6 text-center">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-purple-100 group-hover:bg-purple-50 flex items-center justify-center transition-colors duration-300">
                  <span className="text-3xl transform group-hover:scale-110 transition-transform duration-300">🏛️</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Architecture</h3>
                <p className="text-gray-600">
                  Architectural works are perceived as cultural and political symbols and works of art. Historical civilizations are often known primarily through their architectural achievements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Our Culture Section */}
      <div 
        className="relative py-24 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(/assets/Industries/Ltdimg1.jpg)`,
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="p-8 md:p-12">
            <h2 className="text-4xl font-bold mb-6 text-center">Our Culture</h2>
            <div className="w-24 h-1 bg-blue-400 mx-auto mb-8"></div>
            
            <div className="prose prose-lg text-gray-100 space-y-4">
              <p>
                Every component of the corporate culture needs to underpin what is required from all stakeholders in order to realize the strategic goals. There must be a reinforcing stream of communications. All the actions in the organization need to translate into the cultural realities.
              </p>
              <p>
                A culture can be created or reinforced through the use of socialization. Avenues for socialization abound in functions like selection, placement on the job, job mastery, the measurement and rewarding of performance, and recognition and promotion.
              </p>
              <p>
                Reinforcing a culture can emerge through the stories told and the folklore propagated and, most importantly, through the adherence to chosen important values. The key to the success of the above is to ensure that the culture you wish to socialize others into is an ideal one, necessary for breakthrough performance in your work area or organization.
              </p>
              
              <div className="text-center mt-8">
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center px-8 py-3 border-2 border-white text-white bg-transparent rounded-full hover:bg-white hover:text-black transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
                >
                  Read More
                  <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Industries;
