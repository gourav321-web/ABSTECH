import React from 'react';
import { Link, Outlet, useLocation, Navigate } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom web applications built with modern technologies and best practices.',
      icon: '💻'
    },
    {
      title: 'Mobile Development',
      description: 'Cross-platform mobile applications for iOS and Android.',
      icon: '📱'
    },
    {
      title: 'UI/UX Design',
      description: 'Beautiful and intuitive user interfaces that enhance user experience.',
      icon: '🎨'
    },
    {
      title: 'Cloud Solutions',
      description: 'Scalable and secure cloud infrastructure for your applications.',
      icon: '☁️'
    },
    {
      title: 'DevOps',
      description: 'Streamlined development and deployment processes.',
      icon: '🔄'
    },
    {
      title: 'Consulting',
      description: 'Expert advice and guidance for your technology needs.',
      icon: '💡'
    }
  ];

  const location = useLocation();
  const isNestedRoute = location.pathname !== '/services';

  if (isNestedRoute) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <div 
        className="relative h-96 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/assets/serviceimg/firstService.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our Services
          </h1>
          <p className="text-xl text-gray-200 max-w-4xl mx-auto">
            Innovative solutions tailored to your business needs
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {/* Exposure */}
            <div className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow duration-300 w-full">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 text-2xl mb-4">
                🌍
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Exposure</h3>
              <p className="text-gray-600">
                To the corporate world, to real life applications and to business world in general.
              </p>
            </div>

            {/* Experience */}
            <div className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow duration-300">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 text-2xl mb-4">
                🚀
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Experience</h3>
              <p className="text-gray-600">
                Business, Corporate, Real world applications, grown and a new world full of learning.
              </p>
            </div>

            {/* Satisfaction */}
            <div className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow duration-300">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 text-purple-600 text-2xl mb-4">
                ⭐
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Satisfaction</h3>
              <p className="text-gray-600">
                To get what you wanted and to get trained in industry specific state-of-the-art technologies.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* What We've Been Up To Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              See what we've been up to
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit Ut elit tell award.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
            {/* Card 1 - Exposure */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 w-full">
              <div className="w-28 h-28 mx-auto mb-6 overflow-hidden rounded-full bg-gray-100 flex items-center justify-center">
                <img 
                  src={`${process.env.PUBLIC_URL}/assets/serviceimg/servicelogo1.jpg`} 
                  alt="Exposure" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Exposure</h3>
              <p className="text-gray-600 text-center">
                To the corporate world, to real life applications and to business world in general...
              </p>
            </div>

            {/* Card 2 - Opportunity */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-28 h-28 mx-auto mb-6 overflow-hidden rounded-full bg-gray-100 flex items-center justify-center">
                <img 
                  src={`${process.env.PUBLIC_URL}/assets/serviceimg/servicelogo2.jpg`} 
                  alt="Opportunity" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Opportunity</h3>
              <p className="text-gray-600 text-center">
                To apply thoughts, to prove yourself, to cherish your dreams and to be what you want to be...
              </p>
            </div>

            {/* Card 3 - Experience */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-28 h-28 mx-auto mb-6 overflow-hidden rounded-full bg-gray-100 flex items-center justify-center">
                <img 
                  src={`${process.env.PUBLIC_URL}/assets/serviceimg/servicelogo3.jpg`} 
                  alt="Experience" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Experience</h3>
              <p className="text-gray-600 text-center">
                Business, Corporate, Real world applications, grown and a new world full of learning...
              </p>
            </div>

            {/* Card 4 - Identity */}
            <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="w-28 h-28 mx-auto mb-6 overflow-hidden rounded-full bg-gray-100 flex items-center justify-center">
                <img 
                  src={`${process.env.PUBLIC_URL}/assets/serviceimg/servicelogo4.jpg`} 
                  alt="Identity" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Identity</h3>
              <p className="text-gray-600 text-center">
                As a computer professional whose applications are running live, as an active citizen of India to contribute in their growth.
              </p>
            </div>
          </div>
        </div>
      </div>

      
      {/* Msg Bar Section */}
      <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 py-20 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-20 -left-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-20 -right-20 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {/* Msg Bar Card */}
            <Link to="msg-bar" className="group block p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 w-full">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <svg className="w-8 h-8 text-blue-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">Msg Bar</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Msg Bar gives you free choice to connect with any messaging platform without changing your existing software.
              </p>
              <div className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors group-hover:translate-x-1 duration-300">
                Read More <span className="ml-1 transform transition-transform duration-300 group-hover:translate-x-1">→</span>
              </div>
            </Link>

            {/* Absit Training Card */}
            <Link to="absit-training" className="group block p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors duration-300">
                <svg className="w-8 h-8 text-green-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">Absit Training Cell</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Absits Training cell is one of those rare of the rarest programs for M. Tech, MCA and BE students where you get.
              </p>
              <div className="inline-flex items-center text-green-600 font-medium group-hover:text-green-700 transition-colors group-hover:translate-x-1 duration-300">
                Read More <span className="ml-1 transform transition-transform duration-300 group-hover:translate-x-1">→</span>
              </div>
            </Link>

            {/* Absolute SMSing Card */}
            <Link to="absolute-smsing" className="group block p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                <svg className="w-8 h-8 text-purple-600 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300">Absolute SMSing</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Absolute SMSing suite from the Absit is an initiative in upgrading the messaging world with the fastest and easy to use messaging features.
              </p>
              <div className="inline-flex items-center text-purple-600 font-medium group-hover:text-purple-700 transition-colors group-hover:translate-x-1 duration-300">
                Read More <span className="ml-1 transform transition-transform duration-300 group-hover:translate-x-1">→</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Our Culture Section */}
      <div className="relative py-20 bg-cover bg-center bg-no-repeat bg-fixed"
        style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/assets/serviceimg/serviceculture.jpg)` }}>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
        
        <div className="relative z-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Our Culture
              </h2>
              <div className="mt-6 h-1 w-20 bg-white mx-auto"></div>
            </div>
            
            <div className="text-white p-8">
              <div className="prose prose-invert prose-lg max-w-none">
                <p className="mb-6">
                  Every component of the corporate culture needs to underpin what is required from all stakeholders in order to realize the strategic goals. There must be a reinforcing stream of communications. All the actions in the organization need to translate into the cultural realities.
                </p>
                <p className="mb-6">
                  A culture can be created or reinforced through the use of socialization. Avenues for socialization abound in functions like selection, placement on the job, job mastery, the measurement and rewarding of performance, and recognition and promotion.
                </p>
                <p className="mb-6">
                  Reinforcing a culture can emerge through the stories told and the folklore propagated and, most importantly, through the adherence to chosen important values. The key to the success of the above is to ensure that the culture you wish to socialize others into is an ideal one, necessary for breakthrough performance in your work area or organization. If it is not, then you need to involve everyone in the evaluation and creation of a more suitable culture.
                </p>
              </div>
              
              <div className="mt-10 text-center">
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center px-8 py-3 border-2 border-white text-base font-medium rounded-full text-white hover:bg-white hover:text-black transition-all duration-300"
                >
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
