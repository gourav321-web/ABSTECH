import React from 'react';
import { Link as RouterLink, Outlet } from 'react-router-dom';
import { FaBuilding, FaCity, FaDraftingCompass, FaHome, FaProjectDiagram } from 'react-icons/fa';

const Architecture = () => {
  const services = [
    {
      name: '3D Modeling & Visualization',
      description: 'Bringing designs to life with photorealistic 3D renderings and virtual walkthroughs.',
      icon: FaDraftingCompass,
    },
    {
      name: 'Commercial & Residential Design',
      description: 'Creating functional and beautiful spaces for both commercial and residential projects.',
      icon: FaBuilding,
    },
    {
      name: 'Urban Planning',
      description: 'Designing sustainable and efficient urban environments for the future.',
      icon: FaCity,
    },
    {
      name: 'Interior Design',
      description: 'Transforming spaces with innovative and practical interior solutions.',
      icon: FaHome,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Outlet />
      
      {/* New Architecture Section */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-8 lg:mb-0">
              <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-6">
                Architecture
              </h1>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  As a process, architecture is the activity of designing and constructing buildings and other physical structures by a person or a computer, primarily to provide shelter. A wider definition often includes the design of the total built environment, from the macro level of how a building integrates with its surrounding landscape to the micro level of architectural or construction details and, sometimes, furniture.
                </p>
                <p>
                  Wider still, architecture is the activity of designing any kind of system. As a profession, architecture is the role of those persons or machines providing architectural services. As documentation, usually based on drawings, architecture defines the structure and/or behavior of a building or any other kind of system that is to be or has been constructed.
                </p>
              </div>
            </div>
            <div className="relative w-full max-w-lg h-80 lg:h-96 mx-auto group">
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-indigo-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 group-hover:opacity-100 transition-all duration-700 delay-100"></div>
              
              {/* Main glass card */}
              <div className="relative h-full w-full bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100/30 to-indigo-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Image container */}
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src="/assets/gif/Architect.gif"
                    alt="Architecture Design Process"
                    className="w-full h-full object-cover transform transition-all duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <h3 className="text-xl font-bold mb-1">Design Process</h3>
                    <p className="text-sm text-white/80">Interactive 3D visualization</p>
                  </div>
                </div>
                
                {/* Decorative border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-white/20 pointer-events-none"></div>
              </div>
              
              {/* Floating dot elements */}
              <div className="absolute -top-2 -right-2 w-3 h-3 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300"></div>
              <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-indigo-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-500"></div>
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
                Our Architectural Vision
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                We believe that great architecture balances form and function, creating spaces that inspire 
                while serving practical needs. Our approach combines innovative design with sustainable 
                practices to deliver exceptional results.
              </p>
              <p className="mt-4 text-lg text-gray-600">
                With over 15 years of experience, our team has successfully delivered projects ranging from 
                residential homes to large-scale commercial developments, each with a unique architectural 
                identity.
              </p>
            </div>
            <div className="mt-12 lg:mt-0">
              <div className="space-y-10">
                {services.map((service, index) => (
                  <div key={index} className="flex">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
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

      {/* New Sections */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {/* Section 1: Architects Primary */}
            <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
              <div className="mb-8 lg:mb-0">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                  Architects Primary
                </h2>
                <div className="prose prose-lg text-gray-600 space-y-4">
                  <p>
                    Architects have as their primary object providing for the spatial and shelter needs of people in groups of some kind (families, schools, businesses, etc.) by the creative organisation of materials and components in a land- or city-scape, dealing with mass, space, form, volume, texture, structure, light, shadow, materials, program, and pragmatic elements such as cost, construction limitations and technology, to achieve an end which is functional, economical, practical and often with artistic and aesthetic aspects.
                  </p>
                  <p>
                    This distinguishes architecture from engineering design, which has as its primary object the creative manipulation of materials and forms using mathematical and scientific principles.
                  </p>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="/assets/Industries/arch1.png"
                  alt="Architects Primary"
                  className="rounded-lg shadow-lg w-full h-auto max-h-96 object-cover"
                />
              </div>
            </div>

            {/* Section 2: Separate from the design */}
            <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
              <div className="order-last lg:order-first">
                <img
                  src="/assets/Industries/arch2.png"
                  alt="Separate from the design"
                  className="rounded-lg shadow-lg w-full h-auto max-h-96 object-cover mb-8 lg:mb-0"
                />
              </div>
              <div className="mb-8 lg:mb-0">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                  Separate from the design
                </h2>
                <div className="prose prose-lg text-gray-600 space-y-4">
                  <p>
                    Separate from the design process, architecture is also experienced through the senses, which therefore gives rise to aural, visual, olfactory, and tactile architecture. As people move through a space, architecture is experienced as a time sequence. Even though our culture considers architecture to be a visual experience, the other senses play a role in how we experience both natural and built environments.
                  </p>
                  <p>
                    Attitudes towards the senses depend on culture. The design process and the sensory experience of a space are distinctly separate views, each with its own language and assumptions.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3: Architectural works */}
            <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
              <div className="mb-8 lg:mb-0">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                  Architectural works
                </h2>
                <div className="prose prose-lg text-gray-600 space-y-4">
                  <p>
                    Architectural works are perceived as cultural and political symbols and works of art. Historical civilizations are often known primarily through their architectural achievements. Such buildings as the pyramids of Egypt and the Roman Colosseum are cultural symbols, and are an important link in public consciousness, even when scholars have discovered much about a past civilization through other means.
                  </p>
                  <p>
                    Cities, regions and cultures continue to identify themselves with (and are known by) their architectural monuments. We at Absit have expertise in developing products and offering services which enhances & simplifies your work to limitless boundaries.
                  </p>
                </div>
              </div>
              <div className="flex justify-center">
                <img
                  src="/assets/Industries/arch3.png"
                  alt="Architectural works"
                  className="rounded-lg shadow-lg w-full h-auto max-h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Architecture;