"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  BookOpen,
  Users,
  FileText,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  X,
  GraduationCap,
  Video,
  ClipboardList,
  BarChart3,
} from "lucide-react"

export function DashboardLayout({ children, role = "student", userName = "Abdullahi M" }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userDropdownOpen, setUserDropdownOpen] = useState(false)

  const getNavItems = () => {
    const commonItems = [{ icon: LayoutDashboard, label: "Dashboard", href: `/${role}/dashboard` }]

    if (role === "admin") {
      return [
        ...commonItems,
        { icon: Users, label: "User Management", href: "/admin/manage-users" },
        { icon: CreditCard, label: "Payments", href: "/admin/payments" },
        { icon: BarChart3, label: "Reports", href: "/admin/reports" },
       
      ]
    } else if (role === "lecturer") {
      return [
        ...commonItems,
        { icon: BookOpen, label: "My Courses", href: "/lecturer/courses" },
        { icon: Video, label: "Lessons", href: "/lecturer/lessons" },
        { icon: ClipboardList, label: "Exams", href: "/lecturer/exams" },
        { icon: Users, label: "Students", href: "/lecturer/students" },
        { icon: BarChart3, label: "Results", href: "/lecturer/results" },
        { icon: Settings, label: "Settings", href: "/lecturer/settings" },
      ]
    } else {
      return [
        ...commonItems,
        { icon: BookOpen, label: "Courses", href: "/student/courses" },
        { icon: ClipboardList, label: "Enrollment", href: "/student/enroll" },
        { icon: CreditCard, label: "Payments", href: "/student/payment" },
        { icon: Video, label: "Lessons", href: "/student/lessons" },
        { icon: FileText, label: "Exams", href: "/student/exams" },
        { icon: Settings, label: "Settings", href: "/student/settings" },
      ]
    }
  }

  const navItems = getNavItems()

  const getAvatarFallback = () => {
    return userName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-amber-500" />
          <span className="font-bold text-lg text-slate-900 font-serif">EduLearn</span>
        </div>
        <button 
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="h-6 w-6 text-gray-700" /> : <Menu className="h-6 w-6 text-gray-700" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-40 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-amber-500" />
            <div>
              <h2 className="font-bold text-lg text-slate-900 font-serif">EduLearn</h2>
              <p className="text-xs text-gray-600 capitalize">{role} Portal</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </a>
          ))}
        </nav>

        {/* User Menu */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="relative">
            <button 
              className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors text-left"
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            >
              <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
                <span className="text-sm font-medium text-amber-800">
                  {getAvatarFallback()}
                </span>
              </div>
              <div className="flex flex-col items-start text-sm flex-1">
                <span className="font-medium text-gray-900">{userName}</span>
                <span className="text-xs text-gray-600 capitalize">{role}</span>
              </div>
            </button>

            {/* Dropdown Menu */}
            {userDropdownOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-2 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                <div className="px-3 py-2 border-b border-gray-200">
                  <span className="text-sm font-medium text-gray-900">My Account</span>
                </div>
                <div className="border-b border-gray-200">
                  <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </button>
                </div>
                <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                  <LogOut className="h-4 w-4" />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content - FIXED: Added max-width and proper spacing */}
      <main className="lg:ml-30 pt-16 lg:pt-0 min-h-screen">
        <div className="p-6 max-w-7xl">{children}</div>
      </main>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden" 
          onClick={() => setSidebarOpen(false)} 
        />
      )}
    </div>
  )
}