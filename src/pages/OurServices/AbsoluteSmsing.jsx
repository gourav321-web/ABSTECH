import React from 'react';

const AbsoluteSmsing = () => {
  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
            ABSOLUTE <span className="text-black">SMSing</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-16 bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="lg:w-1/2 p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">SMS Solutions for Your Business</h2>
              <p className="text-lg text-gray-600">
                Powerful SMS solutions to help you connect with your customers instantly and effectively.
              </p>
            </div>
            <div className="lg:w-1/2 h-80 lg:h-96 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-teal-400 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
              <div className="relative w-full h-full bg-white p-1.5 rounded-xl shadow-lg">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-teal-50/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <img 
                    src="/assets/gif/Smsing.gif" 
                    alt="SMS Solutions" 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100"></div>
                <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-teal-400 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150"></div>
              </div>
            </div>
          </div>
          
          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Bulk SMS */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <p className="text-gray-600">
                We offer the best of messaging means for the commercial and personal traits that finely represent communications technology today.
              </p>
            </div>
            
            {/* API Integration */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-green-500">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-gray-600">
                Seamlessly integrate our SMS services with your existing systems and applications, while allowing them to delay their response until it is convenient. Even more important, voice conveys emotion and can provide more in-depth understanding than any text message.
              </p>
            </div>

            {/* SMS Marketing */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-purple-500">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <p className="text-gray-600">
                With the voice calling service you can also target the land line phone users for marketing of your products/services.
              </p>
            </div>
          </div>

          {/* Absolute SMSing Description Section */}
          <div className="mt-20 max-w-6xl mx-auto">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-3">Absolute SMSing</h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-teal-500 mx-auto rounded-full"></div>
              </div>
              
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-6">
                  All you need is just to type the text you wish to share, select the voice of the celebrity in which the message is to be dubbed and assign it to the group to which the message is to be forwarded. The message is collected, recorded in the selected voice and a call is delivered to your aimed group via a recorded file.
                </p>
                <p className="text-gray-700">
                  As the cell phones is at a rapid growth and has created an entirely new medium for publishing contents. Using these devices, we can easily access news, stock quotes, scores and other timely information. It is being widely used for promotions and offers, Appointments reminders, News updates, Internal communication, Event management, Alert Mechanism for Insurance sector, Sending Birthday Alerts, Reminders and Bills automatically to clients.
                </p>
              </div>
            </div>
          </div>

          {/* Three Cards Section */}
          <div className="mt-20">
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Card 1 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-blue-500">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">1. Absolute SMSing Suite</h3>
                <p className="text-gray-600">
                  Absolute SMSing suite from the Absit is an initiative in upgrading the messaging world with the fastest and easy to use messaging features. Absolute SMSing offers the finest and effective messaging service via its Bulk SMSing, D-SMSing and Voice Calling applications.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-green-500">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14a5 5 0 100-10 5 5 0 000 10z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">2. Voice Calling</h3>
                <p className="text-gray-600">
                  It facilitates the user to deliver the message dubbed in your own or selected celebrities voice through a voice call, and helps in reaching the mass audience at an instance. Voice Calling is an appropriate way to provide or initiate a non-real time conversation.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-purple-500">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">3. D-SMSing</h3>
                <p className="text-gray-600">
                  It's a foot ahead of the text messaging as it not only delivers the message to the concerned but meanwhile even entertains the listener with different styles of conversation. Commercial voice recordings can be sent to all of your clients or to a selected group of customers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AbsoluteSmsing;