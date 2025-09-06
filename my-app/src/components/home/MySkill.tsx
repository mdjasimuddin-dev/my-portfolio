// src/components/Skills/Skills.tsx

import React from "react";
import { skills } from "./skillsData";

const MySkills: React.FC = () => {
    return (
        <section className="py-12 bg-gray-100">
            <div className="max-w-5xl mx-auto px-4 text-center">
                <div className='w-full md:w-full lg:w-1/2 text-center space-y-3 mb-2 sm:mb-2 md:mb-5 lg:mb-12 mx-auto'>
                    <h2 className="text-3xl sm:text-3xl lg:text-5xl font-extrabold text-center text-indigo-700 animate-slide-up-1">
                        My <span className="text-primary">Skills</span>
                    </h2>
                    <p className='text-sm sm:text-sm md:text-lg: lg:text-xl font-medium'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus voluptates nam adipisci eum placeat numquam.</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm hover:shadow-md transition transform hover:-translate-y-1"
                        >
                            <div className="text-2xl mb-2">{skill.icon}</div>
                            <div className="text-gray-700 font-medium">{skill.name}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MySkills;
