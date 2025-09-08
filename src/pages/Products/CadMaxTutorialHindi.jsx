import React from 'react';

const CadMaxTutorialHindi = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Side - Text Content */}
          <div className="space-y-6">
            <h1 className="text-4xl font-bold text-gray-900">कैडमैक्स ट्यूटोरियल</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              कैडमैक्स सॉफ्टवेयर सीखने के लिए व्यापक ट्यूटोरियल। पेशेवर तकनीकों और वर्कफ़्लो के साथ सटीक 2D ड्रॉइंग और 3D मॉडल बनाना सीखें।
            </p>
            
            <div className="pt-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">आप क्या सीखेंगे</h2>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>आर्किटेक्चरल ड्राफ्टिंग के लिए आवश्यक टूल और कमांड</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>सटीक 2D फ्लोर प्लान और एलिवेशन बनाना</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>आर्किटेक्चरल विज़ुअलाइज़ेशन के लिए 3D मॉडलिंग तकनीक</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>उद्योग के पेशेवरों से टिप्स और ट्रिक्स</span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Right Side - GIF */}
          <div className="h-full group perspective-1000">
            <div className="relative w-full h-full transition-all duration-700 group-hover:rotate-y-6 group-hover:rotate-x-2 group-hover:scale-[1.02] transform-style-preserve-3d">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl transform translate-z-0">
                <div className="absolute inset-0.5 bg-white rounded-xl p-1.5">
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-gray-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/70 to-indigo-50/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <img 
                      src="/assets/gif/CadMax.gif" 
                      alt="कैडमैक्स ट्यूटोरियल पूर्वावलोकन" 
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

        {/* New Courses Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">हमारे व्यापक CAD कोर्स</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/cadMax1.png" 
                  alt="ऑटोकैड 2D" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">ऑटोकैड 2D</h3>
                <p className="text-gray-600">
                  सीखने की शुरुआत करने वाले उन लोगों के लिए डिजाइन किया गया जिन्हें निर्देशों का पालन करने हेतु रचनात्मक आसानी की जरूरत है जिससे कि वे पेशेवर प्लेटफॉर्म पर काम करने में सक्षम बन सकें।
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/arch2.png" 
                  alt="ऑटोकैड 3D" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">ऑटोकैड 3D</h3>
                <p className="text-gray-600">
                  आपकी 3D मॉडेलिंग गुणवत्ता में वृद्धि करता है और कम समय में ही व्यावसायिक माहौल में काम करने के लिए जरूरी कौशल में आपको निपुण बनाता है।
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/cadMax3.png" 
                  alt="3D मैक्स" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">3D मैक्स</h3>
                <p className="text-gray-600">
                  सूर्य के प्रकाश, कृत्रिम रोशनी, परछाइयों और कैमेरा के व्यापक 3D बाह्य लीवरेजिंग प्रभाव और rendering के बारे में सबकुछ सीखिए।
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* New Sections */}
        <div className="mt-20 max-w-6xl mx-auto space-y-16">
          {/* Section 1 */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">आर्किटेक्चर संबंधी क्षेत्र</h2>
            <div className="prose text-gray-600">
              <p>
                आर्किटेक्चर संबंधी क्षेत्र उन क्षेत्रों में शामिल है जहां सर्वाधिक तेजी आ रही है। इस सेक्टर में 2D और 3D डिजाइनर्स की व्यापक श्रेणियों में प्रोफेशनल मांग निकल रही है और डिजाइनिंग सॉफ्टवेअर्स में ऑटोकैड इस उद्योग में सबसे आगे है।
              </p>
              <p className="mt-4">
                ऑटोकैड पैकेज का उपयोग बड़े पैमाने पर डिजाइन, ड्राफ्टिंग और बिल्डिंग प्लान्स, साइ�ट डवलपमेंट, सिविल वर्क सहित व्यापक स्तर पर सिविल इंजीनियरिंग तथा आर्किटेक्चुरल प्रोजक्ट्स के प्रबंधन में किया जा रहा है। 3D मैक्स डायनामिक इंजीनियरिंग मॉडल की मदद से आप संकल्पना आधारित प्रस्तावों पर अनुसंधान कर सकते हैं और बहुत तेजी के साथ फाइनल डिजाइन पूरी कर सकते हैं।
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">ऑटोकैड 2D डिजाइनिंग</h2>
            <div className="prose text-gray-600">
              <p>
                ऑटोकैड 2D डिजाइनिंग का इस्तेमाल व्यापक पैमाने पर डिजाइन, ड्राफ्टिंग और बिल्डिंग प्लान्स, साइट डवलपमेंट, सिविल वर्क सहित व्यापक स्तर पर सिविल इंजीनियरिंग तथा आर्किटेक्चुरल प्रोजक्ट्स के प्रबंधन में किया जा रहा है।
              </p>
              <p className="mt-4">
                ऑटोकैड 2D डायनामिक इंजीनियरिंग मॉडल की मदद से आप संकल्पना आधारित प्रस्तावों पर अनुसंधान कर सकते हैं और बहुत तेजी के साथ फाइनल डिजाइन पूरी कर सकते हैं। इस तरह डिजाइन परिवर्तन में लगने वाले समय और बहुआयामी परिदृश्यों के आकलन में लगने वाले समय में काफी समय की बचत आप कर सकते हैं।
              </p>
              <p className="mt-4">
                कैडमैक्स ऑटोकैड 2D ट्यूटोरियल को शुरुआत करने वाले लोगों को ध्यान में रखते हुए बनाया गया है प्रोग्राम में शीघ्र महारत हासिल करने के लिए सहज-ज्ञान का एक साधन यह पेश करता है।
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="bg-white p-8 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">कैडमैक्स ट्यूटोरियल कैड सॉफ्टवेअर</h2>
            <div className="prose text-gray-600">
              <p>
                कैडमैक्स ट्यूटोरियल कैड सॉफ्टवेअर की प्रायोगिक उपयोगिता के साथ व्यापक विशेषज्ञता उपलब्ध कराते हैं। वास्तविक प्रोजेक्ट्स और कंपनियों के प्रति यह अंतर्दृष्टि प्रदान करते हैं कि किस तरह व्यावसायिक वातावरण में सॉफ्टवेअर का इस्तेमाल किया जाए और संबंधित समस्याओं को शीघ्र हल किया जाए।
              </p>
              <p className="mt-4">
                यही हमारा लक्ष्य है और इसीलिए कैडमैक्स डिजाइन किया गया है। कैडमैक्स ट्यूटोरियल्स उन विशेषज्ञों के प्रयासों का परिणाम हैं जिनकी पढ़ाई जा रही एप्लीकेशन की प्रायोगिक उपयोगिता पर गहरी पकड़ है।
              </p>
              <p className="mt-4">
                हम सिर्फ बेहतर तरीके से इतना ही नहीं जानते हैं कि क्या पढ़ाया जाना है बल्कि यह भी जानते हैं कि किस तरह पढ़ाया जाना है। समूचे कोर्स को इस प्रकार से डिजाइन किया गया है कि जटिल एप्लीकेशन्स को भी प्रशिक्षु सबसे आसान तरीके से सीख सके।
              </p>
            </div>
          </div>
        </div>

        {/* 3D Modeling Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">3D मॉडलिंग और भविष्य की तकनीक</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <span className="text-4xl">🖥️</span>
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">ऑटोकैड 3D मॉडेलिंग</h3>
                <p className="text-gray-600">
                  ऑटोकैड 3D मॉडेलिंग का इस्तेमाल व्यापक तौर पर डेवलपमेंट डिजाइनिंग, लैंडस्कैप ड्राइंग की ड्राफ्टिंग या व्यावसायिक अथवा रहवासी भवन प्रोजेक्ट्स की स्ट्रक्चुरल स्टील डिटेलिंग के साथ ही जीवित वस्तुओं को ब्ल्यूप्रिंट्स में रूपांतरित करने के लिए भीतरी 3D स्पेसिफिकेशन के लिए किया जाता है।
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <span className="text-4xl">🏗️</span>
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">ऑटोकैड 3D मॉडेलिंग</h3>
                <p className="text-gray-600">
                  ऑटोकैड 3D मॉडेलिंग का इस्तेमाल व्यापक तौर पर डेवलपमेंट डिजाइनिंग, लैंडस्कैप ड्राइंग की ड्राफ्टिंग या व्यावसायिक अथवा रहवासी भवन प्रोजेक्ट्स की स्ट्रक्चुरल स्टील डिटेलिंग के साथ ही जीवित वस्तुओं को ब्ल्यूप्रिंट्स में रूपांतरित करने के लिए भीतरी 3D स्पेसिफिकेशन के लिए किया जाता है।
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all h-full flex flex-col">
              <div className="h-48 bg-gray-100 flex items-center justify-center">
                <span className="text-4xl">🚀</span>
              </div>
              <div className="p-6 flex-grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">क्षितिज पर 3D टेक्नोलॉजी</h3>
                <p className="text-gray-600">
                  क्षितिज पर 3D टेक्नोलॉजी में हुए नए सुधारों के साथ 3D मैक्स के इस्तेमाल से भवनों के अधिक भविष्यसूचक प्रेजेंटेशन प्रस्तुत किए जा सकते हैं। निकट भविष्य में आर्किटेक्चुरल सेक्टर में ड्राफ्टिंग्स का बेहतर प्रेजेंटेशन्स बनाने और थ्री डाइमेन्शियल स्कैल में प्रदर्शित करने के लिए 3D मैक्स का और भी अधिक शक्तिशाली उपयोग निश्चित है।
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CadMaxTutorialHindi;