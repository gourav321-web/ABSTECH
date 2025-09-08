import React from 'react';

const RenderingEngine = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Rendering Engine</h1>
          <p className="text-xl text-gray-600 max-w-6xl mx-auto">
            High-performance rendering solutions for architects and designers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Features List */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
            <ul className="space-y-4">
              <li className="flex items-start group">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3 mt-0.5">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Photorealistic Rendering</h3>
                  <p className="text-gray-600 mt-1">Create stunning, true-to-life visualizations that bring your designs to life with incredible detail and realism.</p>
                </div>
              </li>
              <li className="flex items-start group">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3 mt-0.5">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Real-time Visualization</h3>
                  <p className="text-gray-600 mt-1">See your changes instantly with our powerful real-time rendering technology.</p>
                </div>
              </li>
              <li className="flex items-start group">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3 mt-0.5">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Advanced Material Editor</h3>
                  <p className="text-gray-600 mt-1">Create and customize materials with our intuitive, node-based material editor.</p>
                </div>
              </li>
              <li className="flex items-start group">
                <span className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3 mt-0.5">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </span>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Global Illumination</h3>
                  <p className="text-gray-600 mt-1">Achieve realistic lighting with our advanced global illumination algorithms.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Render GIF */}
          <div className="h-full group perspective-1000">
            <div className="relative w-full h-full transition-all duration-700 group-hover:rotate-y-6 group-hover:rotate-x-2 group-hover:scale-[1.02] transform-style-preserve-3d">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl transform translate-z-0">
                <div className="absolute inset-0.5 bg-white rounded-xl p-1.5">
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-gray-100">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/70 to-indigo-50/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <img 
                      src="/assets/gif/render.gif" 
                      alt="Rendering Engine in Action"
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

        {/* Rendering Engine Section */}
        <div className="mt-20 max-w-6xl mx-auto px-4">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="md:w-1/3">
                <div className="h-24 w-24 bg-indigo-100 rounded-2xl flex items-center justify-center text-5xl mb-4 mx-auto">
                  🖥️
                </div>
              </div>
              <div className="md:w-2/3">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Rendering Engine</h2>
                <div className="prose text-gray-600">
                  <p>
                    Rendering Engine automates the process of generating an image from a model, typically through a 3D Max plug-in. The model is a description of three-dimensional objects in a strictly defined language like 3D Max. It contains comprehensive information about geometry, viewpoint, texture, lighting, and shading.
                  </p>
                  <p className="mt-4">
                    The output is a digital image or raster graphics image. The term "rendering" draws an analogy with an "artist's rendering" of a scene, where the computer interprets the 3D data to produce a 2D representation with realistic lighting, shadows, and materials.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ray Casting Section */}
        <div className="mt-12 max-w-6xl mx-auto px-4">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <div className="flex flex-col md:flex-row-reverse items-center gap-8">
              <div className="md:w-1/3">
                <div className="h-24 w-24 bg-blue-100 rounded-2xl flex items-center justify-center text-5xl mb-4 mx-auto">
                  🌈
                </div>
              </div>
              <div className="md:w-2/3">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Ray Casting & Light Transport</h2>
                <div className="prose text-gray-600">
                  <p>
                    In computer graphics, several families of light transport modeling techniques have emerged to efficiently simulate how light interacts with objects:
                  </p>
                  <ul className="list-disc pl-5 mt-3 space-y-2">
                    <li><span className="font-medium">Rasterization</span> (including scanline rendering) projects objects onto an image plane, prioritizing speed over advanced optical effects.</li>
                    <li><span className="font-medium">Ray casting</span> calculates the observed image from a specific viewpoint using basic optical reflection laws.</li>
                    <li><span className="font-medium">Ray tracing</span> builds on ray casting with more sophisticated optical simulation for realistic lighting and reflections.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ray Casting Details Section */}
        <div className="mt-20 max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Ray Casting in Practice</h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {/* Card 1 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/Render1.png" 
                  alt="Realtime Ray Casting"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Realtime Applications</h3>
                <p className="text-gray-600">
                  Ray casting is primarily used for realtime simulations, such as those in 3D computer games and cartoon animations, where detail is not critical, or where it's more efficient to manually optimize details for better performance during computation.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/Render2.png" 
                  alt="Ray Casting Results"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Visual Characteristics</h3>
                <p className="text-gray-600">
                  This technique is commonly used when animating a large number of frames. The resulting surfaces have a characteristic 'flat' appearance when no additional techniques are applied, as if objects were painted with a matte finish.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 overflow-hidden">
                <img 
                  src="/assets/productimg/Render3.png" 
                  alt="Ray Casting Process"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Technical Process</h3>
                <p className="text-gray-600">
                  The modeled geometry is parsed pixel by pixel, line by line, from the viewpoint outward, similar to casting rays. At each intersection point with an object, the color value is evaluated using various methods to determine the final appearance.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Three Card Section */}
        <div className="mt-20 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Rendering Technology Insights</h2>
          
          <div className="grid md:grid-cols-3 gap-8 px-4">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all h-full flex flex-col">
              <div className="h-16 w-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 text-3xl mb-6 mx-auto">
                🏗️
              </div>
              <h3 className="text-xl font-bold text-center text-gray-900 mb-4">Versatile Applications</h3>
              <p className="text-gray-600 text-center">
                Rendering has uses in architecture, simulators, movie or TV special effects, and design visualization, each employing a different balance of features and techniques.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all h-full flex flex-col">
              <div className="h-16 w-16 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 text-3xl mb-6 mx-auto">
                ⚙️
              </div>
              <h3 className="text-xl font-bold text-center text-gray-900 mb-4">Engineered Excellence</h3>
              <p className="text-gray-600 text-center">
                A rendering engine is a carefully engineered program plug-in, based on a selective mixture of disciplines related to: light physics, visual perception, mathematics, and software development.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all h-full flex flex-col">
              <div className="h-16 w-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 text-3xl mb-6 mx-auto">
                🎨
              </div>
              <h3 className="text-xl font-bold text-center text-gray-900 mb-4">Algorithm Diversity</h3>
              <p className="text-gray-600 text-center">
                Many rendering algorithms have been researched, and software used for rendering may employ a number of different techniques to obtain a final image.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RenderingEngine;