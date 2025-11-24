"use client"
import React from "react";
import { DashboardLayout } from "../../components/DashboardLayout";
import { BookOpen, Video, ClipboardList, Award, Play, Clock } from "lucide-react"
import { Link } from "react-router-dom"

export default function StudentDashboard() {
  const stats = [
    { label: "Enrolled Courses", value: "5", icon: BookOpen, color: "text-blue-600" },
    { label: "Completed Lessons", value: "32", icon: Video, color: "text-green-600" },
    { label: "Pending Exams", value: "3", icon: ClipboardList, color: "text-orange-600" },
    { label: "Certificates", value: "2", icon: Award, color: "text-purple-600" },
  ]

  const enrolledCourses = [
    { name: "Web Development Fundamentals", progress: 65, nextLesson: "CSS Flexbox", instructor: "Dr. Jane Smith" },
    { name: "Data Science Basics", progress: 40, nextLesson: "Data Visualization", instructor: "Prof. Mike Chen" },
    { name: "Mobile App Development", progress: 80, nextLesson: "State Management", instructor: "Sarah Johnson" },
    { name: "Machine Learning", progress: 25, nextLesson: "Linear Regression", instructor: "Dr. Alex Kumar" },
  ]

  const upcomingExams = [
    { course: "Web Development", exam: "HTML & CSS Final", date: "March 15, 2024", duration: "2 hours" },
    { course: "Data Science", exam: "Python Basics Quiz", date: "March 18, 2024", duration: "1 hour" },
    { course: "Mobile Development", exam: "React Native Project", date: "March 22, 2024", duration: "3 hours" },
  ]

  return (
    <DashboardLayout role="student" userName="John Doe">
      <div className="space-y-6 p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Student Dashboard</h1>
            <p className="text-gray-600 text-sm sm:text-base">Continue your learning journey</p>
          </div>
        
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 sm:p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs sm:text-sm font-medium text-gray-600">{stat.label}</h3>
                <stat.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${stat.color}`} />
              </div>
              <div className="text-xl sm:text-2xl font-bold text-gray-900 mt-1 sm:mt-2">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {/* Enrolled Courses */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">My Courses</h2>
                  <p className="text-gray-600 text-sm mt-1">Continue where you left off</p>
                </div>
                <Link 
                  to="/student/lessons"
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  View All Lessons
                </Link>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-3 sm:space-y-4">
                {enrolledCourses.map((course) => (
                  <div
                    key={course.name}
                    className="space-y-3 p-3 sm:p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 text-sm sm:text-base truncate">{course.name}</p>
                        <p className="text-gray-600 text-xs sm:text-sm truncate">by {course.instructor}</p>
                      </div>
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs font-medium flex-shrink-0">
                        {course.progress}%
                      </span>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-gray-600 text-xs sm:text-sm truncate">Next: {course.nextLesson}</p>
                      <Link 
                        to="/student/lessons"
                        className="text-blue-600 hover:text-blue-700 flex items-center text-xs sm:text-sm font-medium flex-shrink-0"
                      >
                        <Play className="h-3 w-3 mr-1" />
                        Continue
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming Exams */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 sm:p-6 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">Upcoming Exams</h2>
                  <p className="text-gray-600 text-sm mt-1">Prepare for your assessments</p>
                </div>
                <Link 
                  to="/student/exams"
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  View All Exams
                </Link>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="space-y-3 sm:space-y-4">
                {upcomingExams.map((exam, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <ClipboardList className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 text-sm sm:text-base">{exam.exam}</p>
                      <p className="text-gray-600 text-xs sm:text-sm">{exam.course}</p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1 sm:mt-2">
                        <p className="text-blue-600 text-xs sm:text-sm">{exam.date}</p>
                        <div className="flex items-center gap-1 text-xs sm:text-sm text-gray-600">
                          <Clock className="h-3 w-3" />
                          {exam.duration}
                        </div>
                      </div>
                    </div>
                    <Link 
                      to="/student/exams"
                      className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-2 sm:px-3 py-1 rounded-lg text-xs sm:text-sm font-medium transition-colors flex-shrink-0"
                    >
                      Prepare
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Learning Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 sm:p-6 border-b border-gray-200">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">Recent Activity</h2>
            <p className="text-gray-600 text-sm mt-1">Your learning progress this week</p>
          </div>
          <div className="p-4 sm:p-6">
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between py-1 sm:py-2">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Video className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">Completed "JavaScript Arrays"</p>
                    <p className="text-gray-600 text-xs sm:text-sm truncate">Web Development • 2 hours ago</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between py-1 sm:py-2">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <ClipboardList className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">Passed "Python Basics Quiz"</p>
                    <p className="text-gray-600 text-xs sm:text-sm truncate">Data Science • Yesterday</p>
                  </div>
                </div>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex-shrink-0">
                  95%
                </span>
              </div>
              <div className="flex items-center justify-between py-1 sm:py-2">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <Award className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">Earned Certificate</p>
                    <p className="text-gray-600 text-xs sm:text-sm truncate">Introduction to Programming • 2 days ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}