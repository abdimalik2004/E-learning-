"use client"
import { DashboardLayout } from "../../components/DashboardLayout"
import { Users, BookOpen, CreditCard, TrendingUp, Plus, FileText } from "lucide-react"

export default function AdminDashboard() {
  const stats = [
    { label: "Total Users", value: "1,234", icon: Users, change: "+12%", color: "text-blue-600" },
    { label: "Revenue", value: "$12,450", icon: CreditCard, change: "+18%", color: "text-orange-600" },
    { label: "Enrollments", value: "892", icon: TrendingUp, change: "+23%", color: "text-purple-600" },
  ]

  const recentActivities = [
    { user: "Sarah Johnson", action: "enrolled in", course: "Web Development", time: "2 hours ago" },
    { user: "Mike Chen", action: "completed", course: "Data Science", time: "4 hours ago" },
    { user: "Emma Wilson", action: "submitted exam for", course: "Machine Learning", time: "6 hours ago" },
    { user: "James Brown", action: "enrolled in", course: "Mobile Development", time: "8 hours ago" },
  ]

  return (
    <DashboardLayout role="admin" userName="Admin User">
      <div className="space-y-6 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 text-sm sm:text-base">Manage your learning platform</p>
          </div>
          
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</div>
              <p className="text-xs text-green-600 mt-1">{stat.change} from last month</p>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <p className="text-gray-600 mt-1">Latest user activities across the platform</p>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-gray-200 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-sm font-medium text-blue-600">
                        {activity.user
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        <span className="text-gray-900">{activity.user}</span>
                        <span className="text-gray-600"> {activity.action} </span>
                        <span className="text-gray-900">{activity.course}</span>
                      </p>
                      <p className="text-xs text-gray-600">{activity.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex flex-col">
              <Users className="h-8 w-8 text-blue-600 mb-2" />
              <h3 className="text-lg font-bold text-gray-900">Manage Users</h3>
              <p className="text-gray-600 text-sm mt-1">Add, edit, or remove users and assign roles</p>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex flex-col">
              <CreditCard className="h-8 w-8 text-orange-600 mb-2" />
              <h3 className="text-lg font-bold text-gray-900">View Payments</h3>
              <p className="text-gray-600 text-sm mt-1">Track payments and generate invoices</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}