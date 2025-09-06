"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react"; // lucide icons for toggle

type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: "What services do you offer?",
    answer:
      "I specialize in full stack web development using the MERN stack (MongoDB, Express.js, React, Node.js). I also build WordPress-based websites and custom web applications.",
  },
  {
    question: "Do you only build websites, or also web applications?",
    answer:
      "Both. I develop static and dynamic websites, as well as complex web applications with authentication, dashboards, APIs, and real-time features.",
  },
  {
    question: "Can you design as well, or just develop?",
    answer:
      "Yes! I design modern, responsive UI using Tailwind CSS, Bootstrap, and Figma. I also work with Elementor & WordPress for visually appealing websites.",
  },
  {
    question: "Do you provide backend development?",
    answer:
      "Absolutely. I create secure and scalable RESTful APIs, authentication systems, and databases using Node.js, Express.js, and MongoDB.",
  },
  {
    question: "Do you offer WordPress services?",
    answer:
      "Yes. I provide custom WordPress development, Elementor-based designs, SEO optimization, and plugin integration.",
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "It depends on the scope. A simple portfolio may take 3–5 days, while a full-featured web application could take 2–6 weeks.",
  },
  {
    question: "Do you work with clients worldwide?",
    answer:
      "Yes, I work remotely with clients across the globe, ensuring clear communication, on-time delivery, and high-quality results.",
  },
  {
    question: "How can I contact you for a project?",
    answer:
      "You can reach me via the Contact Form on my website, or directly through email, LinkedIn, or GitHub. I’ll respond within 24 hours.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="my-5 md:my-10 lg:my-20">
      <div className="w-full md:w-full lg:w-1/2 text-center space-y-3 mb-2 sm:mb-2 md:mb-5 lg:mb-12 mx-auto">
        <h2 className="text-3xl sm:text-3xl lg:text-5xl font-extrabold text-center text-indigo-700 animate-slide-up-1">
          Contact <span className="text-primary">Me</span>
        </h2>
        <p className="text-sm sm:text-sm md:text-lg: lg:text-xl font-medium">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus
          voluptates nam adipisci eum placeat numquam.
        </p>
      </div>
      <div>
        <div className=" mx-auto p-6">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-xl shadow-sm bg-white dark:bg-gray-900 dark:border-gray-700"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex justify-between items-center w-full px-5 py-4 text-left text-lg font-medium text-gray-800 dark:text-gray-200"
                >
                  {faq.question}
                  <ChevronDown
                    className={`h-5 w-5 transform transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-4 text-gray-600 dark:text-gray-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
