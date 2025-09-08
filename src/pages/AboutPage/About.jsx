import React from 'react';
import { Link as RouterLink, Outlet } from 'react-router-dom';
import { CheckCircleIcon, LightBulbIcon, ShieldCheckIcon, UserGroupIcon, ChartBarIcon } from '@heroicons/react/24/outline';

const About = () => {
    const values = [
      {
        name: 'Innovation',
        description: 'Constantly pushing boundaries to deliver cutting-edge solutions.',
        icon: LightBulbIcon,
      },
      {
        name: 'Excellence',
        description: 'Striving for the highest standards in everything we do.',
        icon: ChartBarIcon,
      },
      {
        name: 'Integrity',
        description: 'Building trust through transparency and ethical practices.',
        icon: ShieldCheckIcon,
      },
      {
        name: 'Collaboration',
        description: 'Working together to achieve extraordinary results.',
        icon: UserGroupIcon,
      },
    ];
  
    const features = [
      {
        name: '10+ Years',
        description: 'Of industry experience delivering IT solutions',
      },
      {
        name: '200+',
        description: 'Satisfied clients across various industries',
      },
      {
        name: '50+',
        description: 'Certified IT professionals on our team',
      },
      {
        name: '24/7',
        description: 'Dedicated support for all our clients',
      },
    ];
  
    return (
      <div className="min-h-screen bg-white">
        <Outlet />
        
        {/* Only show the following content if we're at the root /about path */}
        {!window.location.pathname.endsWith('/about') ? null : (
          <>
            {/* Hero Section */}
            <div className="relative bg-gray-900">
              <div className="absolute inset-0">
                <img
                  className="w-full h-full object-cover opacity-50"
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80"
                  alt="About Us"
                />
              </div>
              <div className="relative max-w-6xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  About Us
                </h1>
                <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto">
                  Leading IT Solutions Provider with a Global Presence
                </p>
              </div>
            </div>
  
            {/* Company Overview */}
            <div className="py-16 bg-white overflow-hidden lg:py-24">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
                  <div>
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                      About Absit
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                      A growing software company headquartered in Indore has helped people and businesses 
                      realize their objectives cost-effectively. Our innovations in security systems, 
                      architectural products, and web applications have set the standards for excellence 
                      for small firms and companies in these markets.
                    </p>
                    <p className="mt-4 text-lg text-gray-600">
                      In the year 2003, we started as an educational institution providing coaching for 
                      computer science and Java technologies. Gradually we shifted our core concern from 
                      an educational institution to a software development and service company. In the 
                      same year, we were chosen for a warehouse application that marked the beginning 
                      of our journey in the software industry.
                    </p>
                    <div className="mt-8">
                      <RouterLink
                        to="/contact"
                        className="inline-flex items-center justify-center px-8 py-3 border-2 border-black text-base font-semibold rounded-full text-black bg-white hover:bg-black hover:text-white transition-all duration-300 shadow-md"
                      >
                        Contact Us
                      </RouterLink>
                    </div>
                  </div>
                  <div className="mt-12 lg:mt-0">
                    <img
                      className="w-full h-auto rounded-lg shadow-xl"
                      src="/assets/aboutus/first.jpeg"
                      alt="Our Team at Work"
                      style={{ maxHeight: '500px', objectFit: 'cover' }}
                    />
                  </div>
                </div>
              </div>
            </div>
  
            {/* Company Information */}
            <div className="bg-white py-16 sm:py-20">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                  {/* Registered Office */}
                  <div className="text-center p-6 bg-gray-50 rounded-lg">
                    <div className="flex justify-center mb-4">
                      <img 
                        src="/assets/aboutus/firstlogo.jpg" 
                        alt="Absit Logo"
                        className="h-16 w-auto"
                      />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Registered Office</h3>
                    <p className="text-gray-600">Indore, MP, India</p>
                  </div>
  
                  {/* Branch Offices */}
                  <div className="text-center p-6 bg-gray-50 rounded-lg">
                    <div className="flex justify-center mb-4">
                      <img 
                        src="/assets/aboutus/secondlogo.png" 
                        alt="Branch Offices"
                        className="h-16 w-auto"
                      />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Branch Offices</h3>
                    <p className="text-gray-600">New Delhi, Mumbai, Kolkata & Bengaluru</p>
                  </div>
  
                  {/* Founded */}
                  <div className="text-center p-6 bg-gray-50 rounded-lg">
                    <div className="flex justify-center mb-4">
                      <img 
                        src="/assets/aboutus/thirdlogo.png" 
                        alt="Founded"
                        className="h-16 w-auto"
                      />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Founded</h3>
                    <p className="text-gray-600">In the year 2003 as an educational institution, diversified into a software company in 2005</p>
                  </div>
  
                  {/* Employees */}
                  <div className="text-center p-6 bg-gray-50 rounded-lg">
                    <div className="flex justify-center mb-4">
                      <img 
                        src="/assets/aboutus/fourthlogo.png" 
                        alt="Employees"
                        className="h-16 w-auto"
                      />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Employees</h3>
                    <p className="text-gray-600">30+ skilled and learned employees</p>
                  </div>
                </div>
              </div>
            </div>
  
            {/* Our Journey */}
            <div className="bg-white py-16 sm:py-24">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:text-center">
                  <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                    A growing software company
                  </h2>
                  <div className="mt-6 max-w-4xl mx-auto text-lg text-gray-600 text-left space-y-4">
                    <p>
                      We showcased our ability and dedication in this field and in the same year we secured more than 10 projects from different walks of life. It was the first major breakthrough when we powered a product named '3D innovation' for 'Sana Group'. The first-of-its-kind product was a joint venture between 'the absolute IT' and 'Sana Group'. The product was a huge success around the nation.
                    </p>
                    <p>
                      Only after five months from the launch of '3D Innovation' we came with another product for architectural people. It was 'Best of Architects' which once again turned into a huge success, we got overwhelming feedback from around the nation describing the product as truly a solution for their burning problems.
                    </p>
                    <p>
                      Apart from the two architectural products we have also proved our competency in web development and security systems.
                    </p>
                  </div>
                </div>
              </div>
            </div>
  
            {/* Our Culture */}
            <div className="relative py-16 sm:py-24 bg-gray-900">
              <div className="absolute inset-0 overflow-hidden">
                <img
                  className="w-full h-full object-cover opacity-30"
                  src="/assets/aboutus/aboutculture.jpg"
                  alt="Our Culture"
                />
                <div className="absolute inset-0 bg-gray-900/50" aria-hidden="true" />
              </div>
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:text-center">
                  <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                    Our Culture
                  </h2>
                  <div className="mt-6 max-w-4xl mx-auto text-lg text-gray-200 text-left space-y-4">
                    <p>
                      Every component of the corporate culture needs to underpin what is required from all stakeholders in order to realize the strategic goals. There must be a reinforcing stream of communications. All the actions in the organization need to translate into the cultural realities. A culture can be created or reinforced through the use of socialization.
                    </p>
                    <p>
                      Avenues for socialization abound in functions like selection, placement on the job, job mastery, the measurement and rewarding of performance, and recognition and promotion. Reinforcing a culture can emerge through the stories told and the folklore propagated and, most importantly, through the adherence to chosen important values.
                    </p>
                    <p>
                      The key to the success of the above is to ensure that the culture you wish to socialize others into is an ideal one, necessary for breakthrough performance in your work area or organization. If it is not, then you need to involve everyone in the evaluation and creation of a more suitable culture.
                    </p>
                    <div className="mt-8 text-center">
                      <button className="inline-flex items-center px-8 py-3 border-2 border-white rounded-full text-base font-semibold text-white bg-transparent hover:bg-white hover:text-black transition-all duration-300">
                        Read More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    );
  };
  
  export default About;