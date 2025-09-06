import Image from 'next/image';
import React from 'react';

const Hero = () => {
    return (
        <div className='flex flex-col sm:flex-col md:flex-row lg:flex-row justify-between bg-[#E3E6F1] lg:h-[550px] py-5'>
            <div className='flex-col justify-center flex-1 space-y-5 p-2 sm:p-4 md:p-8 lg:p-10 h-full'>
                <h1 className='text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-extrabold text-black'>Hi, I'm <span className='text-primary'>Md Jasim Uddin</span></h1>
                <h3 className='text-2xl font-medium'>Full Stack Web Developer | WordPress Specialist</h3>
                <p className='text-base w-full'>I build responsive, scalable, and user-friendly websites that solve real-world problems.</p>

                <div className='grid grid-cols-2 gap-5 w-full'>
                    <button className='btn btn-primary w-full'>Download CV</button>
                    <button className='btn btn-outline w-full'>Hire Me</button>
                </div>
            </div>



            {/* Right Image Area */}
            <div className="flex-1 flex justify-center items-center p-4 md:p-8 animate-fade-in-right relative mt-8 md:mt-0">
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-xl border-4 border-white transition-transform duration-500 hover:scale-105">
                    <Image
                        src="https://i.ibb.co.com/pBc2Cg92/IMG-8088.jpg"
                        alt="Md Jasim Uddin"
                        // layout="fill"
                        objectFit="cover"
                        className="rounded-full"
                        height={600}
                        width={600}
                    />
                </div>

            </div>
        </div>
    );
};

export default Hero;