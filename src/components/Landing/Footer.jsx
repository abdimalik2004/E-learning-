import React from 'react'

function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="px-4 sm:px-8 md:px-20 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">EduLearn</h3>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Transform your future with world-class education. Learn anytime, anywhere with expert-led courses designed for success.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="hover:text-white transition-colors duration-200">Home</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Courses</a>
              <a href="#" className="hover:text-white transition-colors duration-200">About Us</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Contact</a>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Support</h4>
            <div className="flex flex-col gap-3">
              <a href="#" className="hover:text-white transition-colors duration-200">Help Center</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors duration-200">FAQs</a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} EduLearn. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors duration-200 text-sm">Privacy</a>
            <a href="#" className="hover:text-white transition-colors duration-200 text-sm">Terms</a>
            <a href="#" className="hover:text-white transition-colors duration-200 text-sm">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer