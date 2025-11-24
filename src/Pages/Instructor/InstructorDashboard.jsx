// pages/lecturer/dashboard.jsx
"use client"

import { DashboardLayout } from "../../components/DashboardLayout"
import { BookOpen, Users, DollarSign, Star, MessageCircle, BarChart3, Clock, TrendingUp } from "lucide-react"

export default function LecturerDashboard() {
  const stats = [
    {
      title: "My Courses",
      value: "8",
      icon: BookOpen,
      color: "blue",
      change: "+2 this month"
    },
    {
      title: "Total Students",
      value: "342",
      icon: Users,
      color: "green",
      change: "Active learners"
    },
    {
      title: "Total Revenue",
      value: "$12,450",
      icon: DollarSign,
      color: "purple",
      change: "+15% from last month"
    },
    {
      title: "Average Rating",
      value: "4.8",
      icon: Star,
      color: "yellow",
      change: "Based on 287 reviews"
    }
  ]

  const recentActivities = [
    { id: 1, student: "Sarah Wilson", action: "enrolled in", course: "Advanced React", time: "2 hours ago" },
    { id: 2, student: "Mike Chen", action: "completed", course: "JavaScript Fundamentals", time: "5 hours ago" },
    { id: 3, student: "Emma Brown", action: "asked a question in", course: "Node.js Masterclass", time: "1 day ago" },
    { id: 4, student: "Alex Rodriguez", action: "submitted assignment for", course: "Web Development", time: "2 days ago" }
  ]

  const upcomingTasks = [
    { id: 1, task: "Grade JavaScript assignments", due: "Tomorrow", priority: "high" },
    { id: 2, task: "Prepare Node.js lecture", due: "In 3 days", priority: "medium" },
    { id: 3, task: "Update course materials", due: "Next week", priority: "low" }
  ]

  return (
    <DashboardLayout role="lecturer" userName="Dr. Abdullahi M">
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, Professor!</h1>
          <p className="text-gray-600">Here's what's happening with your courses today.</p>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`h-10 w-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                  <stat.icon className={`h-5 w-5 text-${stat.color}-600`} />
                </div>
              </div>
              <p className="text-xs text-green-600 mt-2">{stat.change}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Activities */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Activities</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700">View all</button>
            </div>
            <div className="space-y-4">
              {recentActivities.map(activity => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.student}</span> {activity.action} <span className="font-medium">{activity.course}</span>
                    </p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Upcoming Tasks</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700">View all</button>
            </div>
            <div className="space-y-4">
              {upcomingTasks.map(task => (
                <div key={task.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`h-2 w-2 rounded-full ${
                      task.priority === 'high' ? 'bg-red-500' : 
                      task.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{task.task}</p>
                      <p className="text-xs text-gray-500">Due: {task.due}</p>
                    </div>
                  </div>
                  <Clock className="h-4 w-4 text-gray-400" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center group">
              <BookOpen className="h-6 w-6 text-blue-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium text-gray-900">Create Course</span>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center group">
              <BarChart3 className="h-6 w-6 text-green-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium text-gray-900">View Analytics</span>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center group">
              <MessageCircle className="h-6 w-6 text-purple-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium text-gray-900">Messages</span>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-center group">
              <Users className="h-6 w-6 text-orange-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-sm font-medium text-gray-900">Students</span>
            </button>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">87%</p>
              <p className="text-sm text-gray-600">Completion Rate</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Star className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">4.8/5</p>
              <p className="text-sm text-gray-600">Student Satisfaction</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">92%</p>
              <p className="text-sm text-gray-600">Engagement Rate</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}