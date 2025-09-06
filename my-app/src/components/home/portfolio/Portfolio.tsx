"use client";
import React from "react";
import TabFilter from "./Tabs";

const Portfolio = () => {
  return (
    <div className="my-5 lg:my-28">
      <div className="w-full md:w-full lg:w-1/2 text-center space-y-3 mb-2 sm:mb-2 md:mb-5 lg:mb-12 mx-auto">
        <h2 className="text-3xl sm:text-3xl lg:text-5xl font-extrabold text-center text-indigo-700 animate-slide-up-1">
          My <span className="text-primary">Project</span>
        </h2>
        <p className="text-sm sm:text-sm md:text-lg: lg:text-xl font-medium">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus
          voluptates nam adipisci eum placeat numquam.
        </p>
      </div>

      <TabFilter />
    </div>
  );
};

export default Portfolio;
