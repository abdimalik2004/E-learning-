"use client"

import React from "react"
import { ArrowRight, Play, Users, BookOpen, Award } from "lucide-react"

function Hero() {
  return (
    <section id="home" className="w-full relative py-20 lg:py-32 overflow-hidden bg-cyan-50 font-sans">
      <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-balance">
                Learn Anytime, Anywhere with{" "}
                <span className="bg-gradient-to-r from-cyan-600 to-blue-400 bg-clip-text text-transparent">
                  EduLearn
                </span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
                Unlock your potential with world-class courses designed by experts. 
                Start your learning journey today!
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="inline-flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-medium transition-colors group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 pt-8">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-cyan-600" />
                <span className="text-sm text-gray-600">10K+ Students</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-blue-500" />
                <span className="text-sm text-gray-600">500+ Courses</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-green-500" />
                <span className="text-sm text-gray-600">200+ Instructors</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-yellow-500" />
                <span className="text-sm text-gray-600">98% Satisfaction</span>
              </div>
            </div>
          </div>

          {/* Right Feature Card */}
          <div className="relative">
            <div className="relative z-10 bg-white border border-gray-200 rounded-2xl p-8 shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-cyan-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Interactive Learning</h3>
                    <p className="text-sm text-gray-600">
                      Hands-on projects and real-world applications
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Expert Mentorship</h3>
                    <p className="text-sm text-gray-600">
                      Learn from industry professionals
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Award className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Certified Completion</h3>
                    <p className="text-sm text-gray-600">
                      Earn certificates to showcase your skills
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-200/40 to-blue-200/40 rounded-2xl blur-3xl transform rotate-6"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
