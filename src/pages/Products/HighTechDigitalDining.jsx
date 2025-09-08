import React from 'react';

const HighTechDigitalDining = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Hi-Tech Digital Dining</h1>
          <p className="text-xl text-gray-600 max-w-6xl mx-auto leading-relaxed">
            The name says it all - a sophisticated system by AbsIT with forward-looking design, clever features, and exclusive Hi-tech technology providing fast and smart way of ordering at customers' delight.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Redefining Hospitality Excellence</h2>
            <p className="text-gray-600 mb-6 text-lg leading-relaxed">
              Setting standards of excellence for hospitality industry with its graciousness is a perfect branding opportunity for all small and large scale restaurateurs. With entirely new visuals, its design reflects the future aesthetics.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Advancement in communication technology has vastly altered trends in hospitality. Interaction with consumers via digital menu boards has become ever more handier and lucrative. Service applications for palm devices are becoming fundamental for both large and small hotels.
            </p>
          </div>
          <div className="h-full group perspective-1000">
            <div className="relative w-full h-full transition-all duration-700 group-hover:rotate-y-6 group-hover:rotate-x-2 group-hover:scale-[1.02] transform-style-preserve-3d">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl transform translate-z-0">
                <div className="absolute inset-0.5 bg-white rounded-xl p-1.5">
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-gray-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/70 to-indigo-50/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <img 
                      src="/assets/gif/HiTech.gif" 
                      alt="Hi-Tech Digital Dining System in Action"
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

        {/* New Three Card Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Hi-tech Digital Dining</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all h-full flex flex-col">
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-2xl mb-4">
                📱
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Hi-tech Digital Dining</h3>
              <p className="text-gray-600 flex-grow">
                Hi-tech Digital Dining is a stunning tablet application that leads to manifold dynamic content to be displayed instead of, static images of print menu.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all h-full flex flex-col">
              <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-2xl mb-4">
                🔄
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Digital Content</h3>
              <p className="text-gray-600 flex-grow">
                More importantly, digital content can be updated quickly and easily according to altering needs of business incurring no additive expenses.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all h-full flex flex-col">
              <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-2xl mb-4">
                ✨
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">An Ideal Solution</h3>
              <p className="text-gray-600 flex-grow">
                An Ideal synergy for Customers, Management, Entrepreneurs, and Hospitality Industry the world because Hi-tech Digital Dining is the future.
              </p>
            </div>
          </div>
        </div>

        {/* Easy Interface for Tablets Section */}
        <div className="mt-20 max-w-6xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/3 flex justify-center">
                <div className="bg-blue-50 p-6 rounded-xl w-full max-w-xs">
                  <div className="text-5xl text-center mb-4">📱</div>
                  <h3 className="text-xl font-semibold text-center text-gray-800">Tablet Interface</h3>
                </div>
              </div>
              <div className="md:w-2/3">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Easy Interface for Tablets</h2>
                <div className="prose text-gray-600 text-lg">
                  <p>
                    Easy Interface for Tablets replaces the lengthy printed menus infusing all information in a single screen, proffering visual display of all items acquainting guest to the real feel of dishes enlightening them with the ingredients used in preparation, its recipe, appearance, preparation time and price before the dish get served to them.
                  </p>
                  <p className="mt-4">
                    It will aid in precise selection and shields from regrets of erroneous choice. Guest can request for various services like, call the waiter, for personal assistance just on single touch without gazing for someone to come around their side.
                  </p>
                  <p className="mt-4">
                    Further Hi-Tech Digital Dining system facilitate to compute bill amount parallel to dish selection, and prior to finalizing order so that guests are conscious.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The Cuisine Section */}
        <div className="mt-16 max-w-6xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex flex-col md:flex-row-reverse items-center gap-8">
              <div className="md:w-1/3 flex justify-center">
                <div className="bg-green-50 p-6 rounded-xl w-full max-w-xs">
                  <div className="text-5xl text-center mb-4">👨‍🍳</div>
                  <h3 className="text-xl font-semibold text-center text-gray-800">Kitchen Workflow</h3>
                </div>
              </div>
              <div className="md:w-2/3">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">The Cuisine</h2>
                <div className="prose text-gray-600 text-lg">
                  <p>
                    As the cuisine is prepared, kitchen staff merely requires tapping on screen to announce the ready orders. It saves immense time as there is no requisite to call and wait for waiter for pick service and focus can be channelized to subsequent orders.
                  </p>
                  <p className="mt-4">
                    Kitchen workforce can be administered in harmony to the gush of guests that smooth the itinerary preparation system, ensuring efficient operations and timely service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Three Feature Cards Section */}
        <div className="mt-20 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Choose Hi-Tech Digital Dining?</h2>
          
          <div className="grid md:grid-cols-3 gap-8 px-4">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all h-full flex flex-col">
              <div className="h-16 w-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-3xl mb-6 mx-auto">
                👆
              </div>
              <h3 className="text-2xl font-bold text-center text-gray-900 mb-4">Touch Power</h3>
              <div className="prose text-gray-600 text-center">
                <p>
                  Hi-Tech Digital Dining, fondness of all restaurateurs to fashion an impactful brand image amongst customers. Far-fetched features of digital dining are the foundation behind the reputation of our ordering systems.
                </p>
                <p className="mt-3">
                  Guest's experiences a 'no frustration zone' hassle free ordering, no human interaction are required offering complete privacy to visitors.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all h-full flex flex-col">
              <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-3xl mb-6 mx-auto">
                📱
              </div>
              <h3 className="text-2xl font-bold text-center text-gray-900 mb-4">Easy Interface</h3>
              <div className="prose text-gray-600 text-center">
                <p>
                  Easy Interface for Tablets replaces the lengthy printed menus infusing all information in a single screen, proffering visual display of all items acquainting guest to the real feel of dishes.
                </p>
                <p className="mt-3">
                  Enlightening them with the ingredients used in preparation, its recipe, appearance, preparation time and price before the dish get served to them.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all h-full flex flex-col">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-3xl mb-6 mx-auto">
                📺
              </div>
              <h3 className="text-2xl font-bold text-center text-gray-900 mb-4">Live Display</h3>
              <div className="prose text-gray-600 text-center">
                <p>
                  Restaurateurs necessitate maintaining delight for an enduring rapport with their guests. It calls for a speedy service with no bewilderment.
                </p>
                <p className="mt-3">
                  To relieve the trauma Hi-Tech Digital Dining endow with display of awaiting orders in the kitchen area, so that kitchen activities could be supervised accordingly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HighTechDigitalDining;