"use client";

import { useState } from "react";
import { DashboardLayout } from "../../components/DashboardLayout";
import {
  Clock,
  AlertCircle,
  CheckCircle2,
  Play,
  Eye,
  BookOpen,
  TrendingUp,
  Calendar,
  Award,
  BarChart3,
  ChevronRight,
  Search,
  Filter,
  Download,
  Share2,
} from "lucide-react";

export default function StudentExamsPage() {
  const [isExamDialogOpen, setIsExamDialogOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(3600);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [activeTab, setActiveTab] = useState("available");

  // Stats data
  const stats = [
    {
      label: "Total Exams",
      value: "12",
      icon: BookOpen,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Completed",
      value: "8",
      icon: CheckCircle2,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      label: "Average Score",
      value: "82%",
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      label: "Certificates",
      value: "3",
      icon: Award,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  const availableExams = [
    {
      id: 1,
      title: "HTML & CSS Final Exam",
      course: "Web Development Fundamentals",
      questions: 20,
      duration: 60,
      passingScore: 70,
      attempts: 2,
      maxAttempts: 3,
      status: "available",
      progress: 65,
      nextReview: "2024-03-20",
    },
    {
      id: 2,
      title: "JavaScript Basics Quiz",
      course: "Web Development Fundamentals",
      questions: 15,
      duration: 30,
      passingScore: 75,
      attempts: 0,
      maxAttempts: 3,
      status: "available",
      progress: 0,
      nextReview: "2024-03-25",
    },
    {
      id: 3,
      title: "Python Fundamentals Test",
      course: "Data Science Basics",
      questions: 25,
      duration: 90,
      passingScore: 70,
      attempts: 3,
      maxAttempts: 3,
      status: "locked",
      progress: 100,
      nextReview: "2024-04-01",
    },
  ];

  const completedExams = [
    {
      id: 4,
      title: "Introduction to Programming",
      course: "Web Development Fundamentals",
      score: 85,
      passingScore: 70,
      status: "passed",
      date: "2024-02-15",
      attempts: 1,
      timeSpent: "45 min",
    },
    {
      id: 5,
      title: "CSS Fundamentals Quiz",
      course: "Web Development Fundamentals",
      score: 92,
      passingScore: 75,
      status: "passed",
      date: "2024-02-10",
      attempts: 1,
      timeSpent: "30 min",
    },
    {
      id: 6,
      title: "Data Types Quiz",
      course: "Data Science Basics",
      score: 68,
      passingScore: 70,
      status: "failed",
      date: "2024-02-05",
      attempts: 2,
      timeSpent: "55 min",
    },
  ];

  const upcomingDeadlines = [
    { title: "HTML & CSS Final Exam", date: "Mar 15, 2024", type: "exam" },
    { title: "Python Quiz", date: "Mar 18, 2024", type: "quiz" },
    { title: "JavaScript Project", date: "Mar 22, 2024", type: "assignment" },
  ];

  const examQuestions = [
    {
      id: 1,
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "Hyperlinks and Text Markup Language",
      ],
      correctAnswer: 0,
    },
    {
      id: 2,
      question: "Which CSS property is used to change the text color?",
      options: ["text-color", "font-color", "color", "text-style"],
      correctAnswer: 2,
    },
  ];

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartExam = () => {
    setIsExamDialogOpen(true);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
  };

  const getStatusBadge = (status) => {
    const baseClasses = "px-3 py-1 rounded-full text-sm font-medium";

    if (status === "passed" || status === "available") {
      return `${baseClasses} bg-green-100 text-green-800 border border-green-200`;
    } else if (status === "failed") {
      return `${baseClasses} bg-red-100 text-red-800 border border-red-200`;
    } else {
      return `${baseClasses} bg-gray-100 text-gray-800 border border-gray-200`;
    }
  };

  const getTypeBadge = (type) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";

    if (type === "exam") {
      return `${baseClasses} bg-red-100 text-red-800`;
    } else if (type === "quiz") {
      return `${baseClasses} bg-blue-100 text-blue-800`;
    } else {
      return `${baseClasses} bg-purple-100 text-purple-800`;
    }
  };

  return (
    <DashboardLayout role="student" userName="John Doe">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Exam Center
            </h1>
            <p className="text-gray-600 mt-2 text-lg">
              Track your progress and ace your exams
            </p>
          </div>
          <div className="flex items-center gap-3 mt-4 lg:mt-0">
            <div className="relative flex-1 lg:flex-none">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search exams..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full lg:w-64"
              />
            </div>
            <button className="p-2 border border-gray-300 rounded-xl bg-white hover:bg-gray-50 transition-colors">
              <Filter className="h-5 w-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl shadow-sm border border-gray-200/50 p-6 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm text-green-600">
                <TrendingUp className="h-4 w-4 mr-1" />
                <span>+12% from last month</span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200/50 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">My Exams</h2>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Download className="h-4 w-4 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Share2 className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>

              <div className="border-b border-gray-200">
                <div className="flex space-x-8">
                  <button
                    className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === "available"
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                    onClick={() => setActiveTab("available")}
                  >
                    Available Exams
                  </button>
                  <button
                    className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === "results"
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                    onClick={() => setActiveTab("results")}
                  >
                    My Results
                  </button>
                </div>
              </div>

              {/* Available Exams Tab */}
              {activeTab === "available" && (
                <div className="space-y-4 mt-6">
                  {availableExams.map((exam) => (
                    <div
                      key={exam.id}
                      className="bg-gradient-to-r from-white to-gray-50 rounded-xl border border-gray-200/50 p-6 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-xl font-bold text-gray-900">
                              {exam.title}
                            </h3>
                            <span className={getStatusBadge(exam.status)}>
                              {exam.status}
                            </span>
                          </div>
                          <p className="text-gray-600 mt-1">{exam.course}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Next Review</p>
                          <p className="text-sm font-medium text-gray-900">
                            {exam.nextReview}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">Questions</p>
                            <p className="text-lg font-bold text-gray-900">
                              {exam.questions}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Duration</p>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4 text-gray-600" />
                              <p className="text-lg font-bold text-gray-900">
                                {exam.duration} min
                              </p>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">
                              Passing Score
                            </p>
                            <p className="text-lg font-bold text-gray-900">
                              {exam.passingScore}%
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Attempts</p>
                            <p className="text-lg font-bold text-gray-900">
                              {exam.attempts}/{exam.maxAttempts}
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        {exam.progress > 0 && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">
                                Preparation Progress
                              </span>
                              <span className="font-medium text-gray-900">
                                {exam.progress}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${exam.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        )}

                        {exam.status === "available" &&
                          exam.attempts < exam.maxAttempts && (
                            <button
                              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
                              onClick={handleStartExam}
                            >
                              <Play className="mr-2 h-5 w-5" />
                              Start Exam
                            </button>
                          )}
                        {exam.status === "locked" && (
                          <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200">
                            <AlertCircle className="h-6 w-6 text-gray-600 flex-shrink-0" />
                            <p className="text-sm text-gray-600">
                              Maximum attempts reached. Contact your instructor
                              for more information.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Results Tab */}
              {activeTab === "results" && (
                <div className="space-y-4 mt-6">
                  {completedExams.map((exam) => (
                    <div
                      key={exam.id}
                      className="bg-gradient-to-r from-white to-gray-50 rounded-xl border border-gray-200/50 p-6 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="text-xl font-bold text-gray-900">
                              {exam.title}
                            </h3>
                            <span className={getStatusBadge(exam.status)}>
                              {exam.status}
                            </span>
                          </div>
                          <p className="text-gray-600 mt-1">{exam.course}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Time Spent</p>
                          <p className="text-sm font-medium text-gray-900">
                            {exam.timeSpent}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-600">Your Score</p>
                            <p
                              className={`text-3xl font-bold ${
                                exam.status === "passed"
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {exam.score}%
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">
                              Passing Score
                            </p>
                            <p className="text-2xl font-bold text-gray-600">
                              {exam.passingScore}%
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className={`h-3 rounded-full transition-all duration-300 ${
                              exam.status === "passed"
                                ? "bg-gradient-to-r from-green-500 to-green-600"
                                : "bg-gradient-to-r from-red-500 to-red-600"
                            }`}
                            style={{ width: `${exam.score}%` }}
                          ></div>
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-600 pt-2 border-t border-gray-200">
                          <div className="flex items-center gap-4">
                            <span>Completed: {exam.date}</span>
                            <span>•</span>
                            <span>Attempt {exam.attempts}</span>
                          </div>
                          <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            View Details
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200/50 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">
                  Upcoming Deadlines
                </h3>
                <Calendar className="h-5 w-5 text-gray-600" />
              </div>
              <div className="space-y-4">
                {upcomingDeadlines.map((deadline, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          deadline.type === "exam"
                            ? "bg-red-100"
                            : deadline.type === "quiz"
                            ? "bg-blue-100"
                            : "bg-purple-100"
                        }`}
                      >
                        <BarChart3
                          className={`h-4 w-4 ${
                            deadline.type === "exam"
                              ? "text-red-600"
                              : deadline.type === "quiz"
                              ? "text-blue-600"
                              : "text-purple-600"
                          }`}
                        />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {deadline.title}
                        </p>
                        <span className={getTypeBadge(deadline.type)}>
                          {deadline.type}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-gray-900">
                      {deadline.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Chart Placeholder */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200/50 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Performance Trend
              </h3>
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 text-center">
                <BarChart3 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <p className="text-gray-600 text-sm">
                  Performance analytics chart will be displayed here
                </p>
                <button className="mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm">
                  View Detailed Analytics
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Exam Taking Dialog */}
        {isExamDialogOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-2xl">
                <h2 className="text-2xl font-bold">HTML & CSS Final Exam</h2>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-blue-100">
                    Question {currentQuestion + 1} of {examQuestions.length}
                  </span>
                  <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full">
                    <Clock className="h-4 w-4" />
                    <span className="font-medium">
                      {formatTime(timeRemaining)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${
                        ((currentQuestion + 1) / examQuestions.length) * 100
                      }%`,
                    }}
                  ></div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xl font-medium text-gray-900 leading-relaxed">
                    {examQuestions[currentQuestion]?.question}
                  </h3>

                  <div className="space-y-3">
                    {examQuestions[currentQuestion]?.options.map(
                      (option, index) => (
                        <div
                          key={index}
                          className={`flex items-center space-x-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                            selectedAnswer === index
                              ? "border-blue-500 bg-blue-50 shadow-md"
                              : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                          }`}
                          onClick={() => setSelectedAnswer(index)}
                        >
                          <div
                            className={`h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all ${
                              selectedAnswer === index
                                ? "border-blue-500 bg-blue-500"
                                : "border-gray-400"
                            }`}
                          >
                            {selectedAnswer === index && (
                              <div className="h-2 w-2 rounded-full bg-white"></div>
                            )}
                          </div>
                          <label className="flex-1 cursor-pointer text-gray-900 text-lg">
                            {option}
                          </label>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="flex justify-between pt-6 border-t border-gray-200">
                  <button
                    className="px-6 py-3 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md"
                    onClick={() =>
                      setCurrentQuestion(Math.max(0, currentQuestion - 1))
                    }
                    disabled={currentQuestion === 0}
                  >
                    Previous
                  </button>
                  {currentQuestion < examQuestions.length - 1 ? (
                    <button
                      className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
                      onClick={() => {
                        setCurrentQuestion(currentQuestion + 1);
                        setSelectedAnswer(null);
                      }}
                    >
                      Next Question
                    </button>
                  ) : (
                    <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-xl flex items-center transition-all duration-200 transform hover:scale-105 shadow-lg">
                      <CheckCircle2 className="mr-2 h-5 w-5" />
                      Submit Exam
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
