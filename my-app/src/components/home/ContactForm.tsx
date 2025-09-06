"use client";

import Image from "next/image";
import { useState } from "react";
import contactBg from "../../../public/contact_bg.png";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("Please fill in all fields.");
      return;
    }

    try {
      // Example API call (replace with your backend route)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("Message sent successfully ✅");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("Failed to send message ❌");
      }
    } catch (error) {
      setStatus("Something went wrong ❌");
    }
  };

  return (
    <div>
      <div className="w-full md:w-full lg:w-1/2 text-center space-y-3 mb-2 sm:mb-2 md:mb-5 lg:mb-12 mx-auto">
        <h2 className="text-3xl sm:text-3xl lg:text-5xl font-extrabold text-center text-indigo-700 animate-slide-up-1">
          Contact <span className="text-primary">Me</span>
        </h2>
        <p className="text-sm sm:text-sm md:text-lg: lg:text-xl font-medium">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus
          voluptates nam adipisci eum placeat numquam.
        </p>
      </div>

      <div className=" flex flex-col sm:flex-col md:flex-row lg:flex-row mx-auto p-2 lg:p-6 bg-white dark:bg-gray-900 rounded-2xl items-center">
        <div className="flex-1">
          <Image src={contactBg} alt="" width={500} height={500} />
        </div>

        <div className="flex-1 shadow-2xl rounded-2xl p-4 md:p-8 lg:p-10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-3 border rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            ></textarea>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {status && (
        <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-300">
          {status}
        </p>
      )}
    </div>
  );
}
