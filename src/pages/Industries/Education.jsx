import React from 'react';
import { Link as RouterLink, Outlet } from 'react-router-dom';
import { FaGraduationCap, FaLaptop, FaChalkboardTeacher, FaBook, FaUsers } from 'react-icons/fa';

const Education = () => {
  const solutions = [
    {
      name: 'Learning Management Systems',
      description: 'Comprehensive platforms that facilitate course management, content delivery, and student assessment.',
      icon: FaGraduationCap,
    },
    {
      name: 'Virtual Classrooms',
      description: 'Interactive online learning environments that bring students and teachers together from anywhere.',
      icon: FaLaptop,
    },
    {
      name: 'Teacher Training',
      description: 'Professional development programs to help educators effectively integrate technology in teaching.',
      icon: FaChalkboardTeacher,
    },
    {
      name: 'Digital Content',
      description: 'Engaging and interactive educational materials designed for modern learning experiences.',
      icon: FaBook,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Outlet />
      
      {/* Education Technology Section */}
      <div className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mb-8 lg:mb-0">
              <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-6">
                Education Technology
              </h1>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  Empowering educators and students with innovative learning solutions for the digital age
                </p>
              </div>
            </div>
            <div className="relative w-full max-w-lg h-80 lg:h-96 mx-auto group">
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 group-hover:opacity-100 transition-all duration-700"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 group-hover:opacity-100 transition-all duration-700 delay-100"></div>
              
              {/* Main glass card */}
              <div className="relative h-full w-full bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-white/20">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-100/30 to-blue-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Image container */}
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src="/assets/gif/Education.gif"
                    alt="Education Technology"
                    className="w-full h-full object-cover transform transition-all duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <h3 className="text-xl font-bold mb-1">Learning Redefined</h3>
                    <p className="text-sm text-white/80">Interactive education technology</p>
                  </div>
                </div>
                
                {/* Decorative border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-white/20 pointer-events-none"></div>
              </div>
              
              {/* Floating dot elements */}
              <div className="absolute -top-2 -right-2 w-3 h-3 bg-green-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-300"></div>
              <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 delay-500"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Education Philosophy Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Our Education Philosophy
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              Shaping minds and building futures through innovative learning
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-6 mx-auto">
                <FaGraduationCap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Knowledge of the World</h3>
              <p className="text-gray-600 text-center">
                Education gives us the knowledge of the world around us. It develops in us a perspective of looking at life. It helps us build opinions and have points of view on everything in life.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-6 mx-auto">
                <FaLaptop className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Beyond Information</h3>
              <p className="text-gray-600 text-center">
                People debate over the subject of whether education is the only thing that gives knowledge. Some say, education is the process of gaining information about the surrounding world.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 text-purple-600 mb-6 mx-auto">
                <FaBook className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">Knowledge Transformation</h3>
              <p className="text-gray-600 text-center">
                While knowledge is something very different. They are partly right. But the conversion of information to knowledge is possible because of education. Education makes us capable of understanding the things perceived.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* New Education Sections */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {/* Section 1: The Words Cultivate */}
            <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
              <div className="mb-8 lg:mb-0">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                  The Words Cultivate
                </h2>
                <div className="prose prose-lg text-gray-600 space-y-4">
                  <p>
                    The words 'cultivate' and 'civilize' are almost synonymous to the word 'educate'. That says it! Education is important as it teaches us the right behavior, the good manners thus making us civilized. It teaches us how to lead our lives. Education is the basis of culture and civilization.
                  </p>
                  <p>
                    It is instrumental in the development of our values and virtues. Education cultivates us into mature individuals, individuals capable of planning for our futures and taking the right decisions. Education arms us with an insight to look at our lives and learn from every experience. The future of a nation is safe in the hands of educated individuals.
                  </p>
                  <p>
                    Education is important for the economic growth of a nation. It fosters principles of equality and socialism. Education forms a support system for talents to excel in life. It is the backbone of society.
                  </p>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="bg-gray-100 p-8 rounded-xl w-full">
                  <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-center h-64 bg-green-50 rounded-lg">
                      <FaGraduationCap className="h-16 w-16 text-green-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Education is Important */}
            <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
              <div className="order-last lg:order-first">
                <div className="bg-blue-50 p-8 rounded-xl">
                  <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-center h-64 rounded-lg">
                      <FaLaptop className="h-16 w-16 text-blue-500" />
                    </div>
                  </div>
                </div>
              </div>
              <div className="mb-8 lg:mb-0">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                  Education is Important
                </h2>
                <div className="prose prose-lg text-gray-600 space-y-4">
                  <p>
                    Education is important because it equips us with all that is needed to make our dreams come true. Education opens doors of brilliant career opportunities. It fetches better prospects in career and growth.
                  </p>
                  <p>
                    Every employer of today requires his prospective employees to be well educated. He requires expertise. So, education becomes an eligibility criterion for employment into any sector of the industry. We are rewarded for exercising the expertise required for the field we venture.
                  </p>
                  <p>
                    We are weighed in the market on the basis of our educational skills and how well we can apply them. Education is essential as it paves the path leading to disillusionment. It wipes out all the wrong beliefs in our minds.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3: Framework of Education */}
            <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
              <div className="mb-8 lg:mb-0">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
                  Framework of Education
                </h2>
                <div className="prose prose-lg text-gray-600 space-y-4">
                  <p>
                    Schools and colleges define the basic framework of education. Schooling gives us the fundamentals whereas we specialize in fields of our interest, during the degree courses. But education does not end here. It is a lifelong process.
                  </p>
                  <p>
                    Self-learning begins at the point that marks the end of institutional education. The process of self-learning continues...
                  </p>
                  <p>
                    Giving a due respect to all the education/knowledge givers and seekers AbsIT started Absit training cell. AbsIT training try to provide students with great teachers who love their subject and convey that enthusiasm to students. They care about students and feel privileged to teach. They view learning as a verb rather than a noun, not as neatly packaged facts but as an ongoing process of discovery.
                  </p>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="bg-purple-50 p-8 rounded-xl w-full">
                  <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-center h-64 rounded-lg">
                      <FaBook className="h-16 w-16 text-purple-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Training and Development Section */}
      <div className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Our Training Approach
            </h2>
            <p className="mt-4 text-xl text-gray-600">
              Empowering students and professionals through comprehensive learning experiences
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Card 1: Industrial Training */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 text-blue-600 mb-6 mx-auto">
                <FaGraduationCap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                Industrial Training
              </h3>
              <p className="text-gray-600">
                Here we provide one to six months Industrial Training to M. Tech, B.Tech, ME, BE and MCA Students, which is a part of their Graduate/Post Graduate Degree Programmes. Most students waste their precious time meant to get hands-on experience on the latest technologies either joining training institutes or non-software development companies.
              </p>
            </div>

            {/* Card 2: Project Managers */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-green-100 text-green-600 mb-6 mx-auto">
                <FaUsers className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                Project Managers
              </h3>
              <p className="text-gray-600">
                Absit will provide an opportunity to work with the team of software people, under the guidance of developers, researchers & project managers. The training includes both classroom training and once you learn the language and database, you will be put on the project.
              </p>
            </div>

            {/* Card 3: Good Teaching */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 text-purple-600 mb-6 mx-auto">
                <FaChalkboardTeacher className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                Good Teaching
              </h3>
              <p className="text-gray-600">
                There is much debate as to how to measure good teaching. No one is exactly sure how to define excellent teaching, because no one ever finishes the process of becoming a master teacher, just as no one ever finally reaches the goal of becoming a truly educated person. No single style or formula for good teaching can be passed on.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;