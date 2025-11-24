import React from "react";
import NavBar from "../../components/Landing/NavBar"; // adjust path if needed

function About() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ✅ Navigation */}
      <NavBar />
      

      {/* ✅ Page Content */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          About Us
        </h1>

        <p className="text-gray-600 leading-relaxed mb-6">
          Welcome to <span className="font-semibold text-cyan-600">EduLearn</span>, 
          your trusted e-learning platform designed to empower learners and educators alike. 
          Our mission is to make high-quality education accessible, flexible, and engaging for everyone.
        </p>

        <h2 className="text-2xl font-semibold text-gray-800 mt-10 mb-4">
          Why Choose Us?
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Expert educators with real-world experience</li>
          <li>Diverse range of courses tailored for all levels</li>
          <li>Interactive and practical learning methods</li>
          <li>Flexible study at your own pace</li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-800 mt-10 mb-4">
          Our Vision
        </h2>
        <p className="text-gray-600 leading-relaxed">
          We envision a world where anyone, anywhere can learn the skills they need to succeed. 
          Through innovation and collaboration, we aim to bridge the gap between learners and knowledge.
        </p>
      </div>
    </div>
  );
}

export default About;
