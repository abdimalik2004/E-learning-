"use client"

import { useState } from "react"
import { DashboardLayout } from "../../components/DashboardLayout";
import { Video, FileText, Play, CheckCircle2, Lock, Download } from "lucide-react"

export default function StudentLessonsPage() {
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [isPlayerOpen, setIsPlayerOpen] = useState(false)

  const courses = [
    {
      id: 1,
      name: "Web Development Fundamentals",
      progress: 65,
      lessons: [
        {
          id: 1,
          title: "Course Syllabus",
          type: "pdf",
          duration: "N/A",
          order: 0,
          completed: true,
          locked: false,
        },
        {
          id: 2,
          title: "Introduction to HTML",
          type: "video",
          duration: "15:30",
          order: 1,
          completed: true,
          locked: false,
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        },
        {
          id: 3,
          title: "CSS Basics",
          type: "video",
          duration: "22:45",
          order: 2,
          completed: true,
          locked: false,
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        },
        {
          id: 4,
          title: "JavaScript Variables",
          type: "video",
          duration: "18:20",
          order: 3,
          completed: false,
          locked: false,
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        },
        {
          id: 5,
          title: "JavaScript Functions",
          type: "video",
          duration: "20:15",
          order: 4,
          completed: false,
          locked: true,
        },
      ],
    },
    {
      id: 2,
      name: "Data Science Basics",
      progress: 40,
      lessons: [
        {
          id: 6,
          title: "Python Fundamentals",
          type: "video",
          duration: "25:10",
          order: 1,
          completed: true,
          locked: false,
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        },
        {
          id: 7,
          title: "Data Structures Overview",
          type: "slides",
          duration: "N/A",
          order: 2,
          completed: false,
          locked: false,
        },
        {
          id: 8,
          title: "NumPy Basics",
          type: "video",
          duration: "30:00",
          order: 3,
          completed: false,
          locked: true,
        },
      ],
    },
  ]

  const handleLessonClick = (lesson) => {
    if (!lesson.locked) {
      setSelectedLesson(lesson)
      setIsPlayerOpen(true)
    }
  }

  const handleMarkComplete = () => {
    // Mark lesson as complete
    setIsPlayerOpen(false)
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case "video":
        return <Video className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
      case "pdf":
        return <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" />
      case "slides":
        return <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
      default:
        return <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
    }
  }

  const getTypeLabel = (type) => {
    switch (type) {
      case "video":
        return "Video"
      case "pdf":
        return "PDF"
      case "slides":
        return "Slides"
      default:
        return "Material"
    }
  }

  return (
    <DashboardLayout role="student" userName="John Doe">
      <div className="space-y-6 p-4 sm:p-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">My Lessons</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">Access your course materials and track progress</p>
        </div>

        {/* Courses with Lessons */}
        <div className="space-y-4 sm:space-y-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-gray-200">
              {/* Course Header */}
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div className="flex-1">
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900">{course.name}</h2>
                    <p className="text-gray-600 text-sm mt-1 sm:mt-2">
                      {course.lessons.filter((l) => l.completed).length}/{course.lessons.length} lessons completed
                    </p>
                  </div>
                  <span className="bg-gray-100 text-gray-800 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium self-start sm:self-auto">
                    {course.progress}%
                  </span>
                </div>
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2 mt-3 sm:mt-4">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Lessons List */}
              <div className="p-4 sm:p-6">
                <div className="space-y-2 sm:space-y-3">
                  {course.lessons
                    .sort((a, b) => a.order - b.order)
                    .map((lesson) => (
                      <div
                        key={lesson.id}
                        className={`flex items-center justify-between p-3 sm:p-4 rounded-lg border border-gray-200 transition-colors ${
                          lesson.locked 
                            ? "opacity-50 cursor-not-allowed" 
                            : "hover:bg-gray-50 cursor-pointer"
                        }`}
                        onClick={() => handleLessonClick(lesson)}
                      >
                        <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                          <div
                            className={`h-8 w-8 sm:h-10 sm:w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                              lesson.completed 
                                ? "bg-green-100" 
                                : lesson.locked 
                                ? "bg-gray-100" 
                                : "bg-blue-100"
                            }`}
                          >
                            {lesson.locked ? (
                              <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500" />
                            ) : lesson.completed ? (
                              <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
                            ) : (
                              getTypeIcon(lesson.type)
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1 sm:gap-2">
                              <span className="text-xs sm:text-sm text-gray-500">#{lesson.order}</span>
                              <p className="font-medium text-gray-900 text-sm sm:text-base truncate">{lesson.title}</p>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 mt-1 truncate">
                              {getTypeLabel(lesson.type)} • {lesson.duration}
                            </p>
                          </div>
                        </div>
                        {!lesson.locked && !lesson.completed && (
                          <button className="bg-blue-600 hover:bg-blue-700 text-white px-2 sm:px-3 py-1 sm:py-2 rounded-lg flex items-center text-xs sm:text-sm transition-colors flex-shrink-0 ml-2">
                            <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                            Start
                          </button>
                        )}
                        {lesson.completed && (
                          <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs sm:text-sm transition-colors flex-shrink-0 ml-2">
                            Review
                          </button>
                        )}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Player Modal */}
        {isPlayerOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-2 sm:p-4">
            <div className="bg-white rounded-lg sm:rounded-xl w-full max-w-2xl sm:max-w-4xl max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="p-4 sm:p-6 border-b border-gray-200">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 truncate">{selectedLesson?.title}</h2>
                <p className="text-gray-600 mt-1 text-sm">
                  {selectedLesson?.type === "video" ? "Video Lesson" : "Course Material"}
                </p>
              </div>

              {/* Modal Content */}
              <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                {selectedLesson?.type === "video" ? (
                  <div className="aspect-video bg-black rounded-lg overflow-hidden">
                    <iframe
                      width="100%"
                      height="100%"
                      src={selectedLesson?.videoUrl}
                      title={selectedLesson?.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    ></iframe>
                  </div>
                ) : (
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center p-4">
                    <div className="text-center">
                      <FileText className="h-12 w-12 sm:h-16 sm:w-16 text-gray-400 mx-auto mb-3 sm:mb-4" />
                      <p className="text-gray-600 text-sm sm:text-base">
                        {selectedLesson?.type === "pdf" ? "PDF Document" : "Presentation Slides"}
                      </p>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center mx-auto mt-3 sm:mt-4 transition-colors text-sm">
                        <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                        Download Material
                      </button>
                    </div>
                  </div>
                )}
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 pt-3 sm:pt-4 border-t border-gray-200">
                  <p className="text-sm text-gray-600">Duration: {selectedLesson?.duration}</p>
                  <div className="flex gap-2 w-full sm:w-auto">
                    <button 
                      className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-3 sm:px-4 py-2 rounded-lg transition-colors text-sm flex-1 sm:flex-none"
                      onClick={() => setIsPlayerOpen(false)}
                    >
                      Close
                    </button>
                    {!selectedLesson?.completed && (
                      <button 
                        className="bg-green-600 hover:bg-green-700 text-white px-3 sm:px-4 py-2 rounded-lg flex items-center transition-colors text-sm flex-1 sm:flex-none"
                        onClick={handleMarkComplete}
                      >
                        <CheckCircle2 className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                        Mark Complete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}