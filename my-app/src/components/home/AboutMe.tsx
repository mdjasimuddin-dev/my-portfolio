// src/components/AboutMe.tsx
'use client';

import React from 'react';
import Image from 'next/image';

const AboutMe: React.FC = () => {
  return (
    <section id="about" className=" py-5 sm:py-5 md:py-10 lg:py-16  text-gray-800 animate-fade-in">
      <div className="container mx-auto px-2 sm:px-2 md:px-6 lg:px-12">
        <div className='w-full md:w-full lg:w-1/2 text-center space-y-3 mb-2 sm:mb-2 md:mb-5 lg:mb-12 mx-auto'>
          <h2 className="text-3xl sm:text-3xl lg:text-5xl font-extrabold text-center text-indigo-700 animate-slide-up-1">
            About Me
          </h2>
          <p className='text-sm sm:text-sm md:text-lg: lg:text-xl font-medium'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus voluptates nam adipisci eum placeat numquam.</p>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-5 sm:gap-5 md:gap-8 lg:gap-12">
          {/* Left: Image Section */}
          <div className="flex-shrink-0 w-64 h-80 sm:w-80 sm:h-80 lg:w-96 lg:h-full overflow-hidden shadow-lg lg:shadow-2xl border-4 border-white animate-fade-in-left transition-transform duration-500 hover:scale-105">
            <Image
              src="https://i.ibb.co.com/pBc2Cg92/IMG-8088.jpg"
              alt="Md Jasim Uddin"
              // layout="fill"
              // objectFit="cover"
              // className="rounded-full"
              height={800}
              width={600}
            />
          </div>

          {/* Right: Text Content Section */}
          <div className="flex-1 w-full text-center md:text-left animate-fade-in-right">
            <h3 className="text-lg sm:text-lg md:text-xl lg:text-2xl font-bold sm:mb-2 md:mb-4 mb-4 animate-slide-up-2 uppercase text-primary">
              Md Jasim Uddin
            </h3>
            <p className="text-sm sm:text-sm md:text-lg lg:text-xl leading-relaxed mb-6 text-gray-700 animate-slide-up-3">
              Hello! I'm Md Jasim Uddin, a passionate Full Stack Web Developer who loves creating dynamic and user-centric web applications. I'm an expert at turning complex ideas into elegant digital solutions. My goal is to build websites and applications that are not only functional but also provide an excellent user experience. My interest in web development drives me to continuously learn new technologies and grow my skills.            </p>


            <div className="mt-8 animate-slide-up-5">
              <h4 className="text-sm sm:text-sm md:text-lg lg:text-xl font-bold sm:mb-2 md:mb-4 mb-4 animate-slide-up-2 uppercase text-primary">
                My Expertise
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm sm:text-sm md:text-md lg:text-lg text-gray-700 list-disc list-inside">
                <li className="flex items-center"><span className="mr-2 text-indigo-500">&#10003;</span> Full Stack Development</li>
                <li className="flex items-center"><span className="mr-2 text-indigo-500">&#10003;</span> Next.js & React.js</li>
                <li className="flex items-center"><span className="mr-2 text-indigo-500">&#10003;</span> TypeScript & JavaScript</li>
                <li className="flex items-center"><span className="mr-2 text-indigo-500">&#10003;</span> Tailwind CSS & Styled Components</li>
                <li className="flex items-center"><span className="mr-2 text-indigo-500">&#10003;</span> Node.js & Express.js</li>
                <li className="flex items-center"><span className="mr-2 text-indigo-500">&#10003;</span> MongoDB & MySQL</li>
                <li className="flex items-center"><span className="mr-2 text-indigo-500">&#10003;</span> WordPress Development (Themes/Plugins)</li>
                <li className="flex items-center"><span className="mr-2 text-indigo-500">&#10003;</span> Git & GitHub</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;