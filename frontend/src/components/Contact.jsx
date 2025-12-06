import React, { useState } from 'react'

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add EmailJS or backend API here
    alert("Message Sent!");
  };

  return (
    <div className="w-full py-10">

      {/* Title */}
      <div className="flex justify-center items-center m-5">
        <h1 className="text-yellow-400 font-orbitron text-4xl">
          CONTACT ME
        </h1>
      </div>

      {/* Form Container */}
      <div className="flex flex-col justify-center items-center lg:flex-row lg:flex-wrap font-Anton gap-5 lg:gap-20 w-full">

        <form 
          onSubmit={handleSubmit}
          className="w-11/12 md:w-1/2 lg:w-2/5 bg-gray-900 p-7 rounded-2xl shadow-lg border border-yellow-300/50"
        >

          {/* Name */}
          <label className="text-yellow-300 text-xl">Name</label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 mt-2 mb-4 bg-gray-800 text-white rounded-xl outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Enter your name"
          />

          {/* Email */}
          <label className="text-yellow-300 text-xl">Email</label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 mt-2 mb-4 bg-gray-800 text-white rounded-xl outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Enter your email"
          />

          {/* Message */}
          <label className="text-yellow-300 text-xl">Message</label>
          <textarea
            name="message"
            required
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 mt-2 mb-5 bg-gray-800 text-white rounded-xl outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Write your message"
          ></textarea>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-yellow-400 text-xl font-orbitron text-black font-bold py-3 rounded-xl transition-all duration-300 hover:bg-yellow-500 hover:scale-[1.02]"
          >
            Send Message
          </button>
        </form>

      </div>
    </div>
  );
};

export default Contact;
