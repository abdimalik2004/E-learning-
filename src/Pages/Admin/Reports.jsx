"use client"

import { useState } from "react"
import { DashboardLayout } from "../../components/DashboardLayout"
import { Download, Users, BookOpen, TrendingUp, DollarSign, GraduationCap, Award, Clock, Target } from "lucide-react"

export default function AdminReportsPage() {
  const [timeRange, setTimeRange] = useState("month")
  const [activeTab, setActiveTab] = useState("courses")

  const overviewStats = [
    { label: "Total Students", value: "1,234", change: "+12%", icon: Users, color: "text-blue-600" },
    { label: "Active Courses", value: "45", change: "+5%", icon: BookOpen, color: "text-purple-600" },
    { label: "Total Revenue", value: "$124,500", change: "+18%", icon: DollarSign, color: "text-green-600" },
    { label: "Completion Rate", value: "78%", change: "+3%", icon: TrendingUp, color: "text-orange-600" },
  ]

  const coursePerformance = [
    {
      course: "Web Development Fundamentals",
      students: 234,
      completed: 182,
      avgScore: 85,
      revenue: 69366,
      completionRate: 78,
    },
    {
      course: "Data Science Basics",
      students: 189,
      completed: 145,
      avgScore: 82,
      revenue: 75561,
      completionRate: 77,
    },
    {
      course: "Mobile App Development",
      students: 156,
      completed: 128,
      avgScore: 88,
      revenue: 54594,
      completionRate: 82,
    },
    {
      course: "Machine Learning Intro",
      students: 142,
      completed: 98,
      avgScore: 79,
      revenue: 63858,
      completionRate: 69,
    },
  ]

  const studentProgress = [
    { range: "0-25%", count: 45, percentage: 12 },
    { range: "26-50%", count: 89, percentage: 24 },
    { range: "51-75%", count: 156, percentage: 42 },
    { range: "76-100%", count: 82, percentage: 22 },
  ]

  const examStats = [
    { exam: "HTML & CSS Final", attempts: 234, avgScore: 82, passRate: 91 },
    { exam: "JavaScript Basics", attempts: 189, avgScore: 78, passRate: 86 },
    { exam: "Python Fundamentals", attempts: 156, avgScore: 85, passRate: 89 },
    { exam: "React Components", attempts: 142, avgScore: 75, passRate: 78 },
  ]

  const revenueByMonth = [
    { month: "Jan", revenue: 8500 },
    { month: "Feb", revenue: 12340 },
    { month: "Mar", revenue: 15200 },
    { month: "Apr", revenue: 18900 },
    { month: "May", revenue: 22100 },
    { month: "Jun", revenue: 19800 },
  ]

  return (
    <DashboardLayout role="admin" userName="Admin User">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600">Comprehensive platform insights and metrics</p>
          </div>
          <div className="flex gap-2">
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="w-[180px] border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">Last 7 days</option>
              <option value="month">Last 30 days</option>
              <option value="quarter">Last 3 months</option>
              <option value="year">Last year</option>
            </select>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center gap-2 hover:bg-blue-700 transition-colors">
              <Download className="h-4 w-4" />
              Export Report
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {overviewStats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div className="mt-2">
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <p className="text-xs text-gray-500 mt-1">{stat.change} from last period</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              {[
                { id: "courses", label: "Course Performance" },
                { id: "students", label: "Student Progress" },
                { id: "exams", label: "Exam Analytics" },
                { id: "revenue", label: "Revenue" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-6 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Course Performance Tab */}
            {activeTab === "courses" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Course Performance Overview</h2>
                  <p className="text-gray-600">Detailed metrics for all active courses</p>
                </div>
                <div className="space-y-6">
                  {coursePerformance.map((course) => (
                    <div key={course.course} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{course.course}</p>
                          <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {course.students} students
                            </span>
                            <span className="flex items-center gap-1">
                              <GraduationCap className="h-4 w-4" />
                              {course.completed} completed
                            </span>
                            <span className="flex items-center gap-1">
                              <Award className="h-4 w-4" />
                              Avg: {course.avgScore}%
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4" />${course.revenue.toLocaleString()}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-gray-900">{course.completionRate}%</p>
                          <p className="text-xs text-gray-600">Completion</p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${course.completionRate}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Student Progress Tab */}
            {activeTab === "students" && (
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Student Progress Distribution</h2>
                    <p className="text-gray-600">Students grouped by course completion</p>
                  </div>
                  <div className="space-y-4">
                    {studentProgress.map((range) => (
                      <div key={range.range} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-900">{range.range} Complete</span>
                          <span className="text-sm text-gray-600">
                            {range.count} students ({range.percentage}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-600 h-2 rounded-full" 
                            style={{ width: `${range.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Student Engagement</h2>
                    <p className="text-gray-600">Key engagement metrics</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">Avg. Study Time</p>
                          <p className="text-xs text-gray-600">Per student per week</p>
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">8.5h</p>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-3">
                        <Target className="h-5 w-5 text-purple-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">Active Students</p>
                          <p className="text-xs text-gray-600">Last 7 days</p>
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">892</p>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                      <div className="flex items-center gap-3">
                        <Award className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">Certificates Issued</p>
                          <p className="text-xs text-gray-600">This month</p>
                        </div>
                      </div>
                      <p className="text-2xl font-bold text-gray-900">156</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Exam Analytics Tab */}
            {activeTab === "exams" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Exam Performance Analytics</h2>
                  <p className="text-gray-600">Success rates and average scores across all exams</p>
                </div>
                <div className="space-y-4">
                  {examStats.map((exam) => (
                    <div
                      key={exam.exam}
                      className="flex items-center justify-between p-4 rounded-lg border border-gray-200"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{exam.exam}</p>
                        <p className="text-sm text-gray-600">{exam.attempts} attempts</p>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-gray-900">{exam.avgScore}%</p>
                          <p className="text-xs text-gray-600">Avg Score</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-purple-600">{exam.passRate}%</p>
                          <p className="text-xs text-gray-600">Pass Rate</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Revenue Tab */}
            {activeTab === "revenue" && (
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Revenue Trend</h2>
                    <p className="text-gray-600">Monthly revenue over the last 6 months</p>
                  </div>
                  <div className="space-y-4">
                    {revenueByMonth.map((data) => (
                      <div key={data.month} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-900">{data.month}</span>
                          <span className="text-sm font-bold text-gray-900">${data.revenue.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${(data.revenue / 25000) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Revenue Breakdown</h2>
                    <p className="text-gray-600">Revenue sources and categories</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Course Enrollments</p>
                        <p className="text-xs text-gray-600">Primary revenue source</p>
                      </div>
                      <p className="text-xl font-bold text-gray-900">$98,500</p>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Subscription Plans</p>
                        <p className="text-xs text-gray-600">Monthly recurring</p>
                      </div>
                      <p className="text-xl font-bold text-gray-900">$18,900</p>
                    </div>
                    <div className="flex items-center justify-between p-4 rounded-lg border border-gray-200">
                      <div>
                        <p className="text-sm font-medium text-gray-900">Certifications</p>
                        <p className="text-xs text-gray-600">Certificate fees</p>
                      </div>
                      <p className="text-xl font-bold text-gray-900">$7,100</p>
                    </div>
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-gray-900">Total Revenue</p>
                        <p className="text-2xl font-bold text-blue-600">$124,500</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Top Performers */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-900">Top Performing Courses</h2>
              <p className="text-gray-600">Highest rated and most enrolled</p>
            </div>
            <div className="space-y-4">
              {coursePerformance
                .sort((a, b) => b.avgScore - a.avgScore)
                .slice(0, 3)
                .map((course, index) => (
                  <div key={course.course} className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-600">#{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-900">{course.course}</p>
                      <p className="text-xs text-gray-600">{course.students} students</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">{course.avgScore}%</p>
                      <p className="text-xs text-gray-600">Avg Score</p>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          
        </div>
      </div>
    </DashboardLayout>
  )
}