export const dummyCourses = [
  {
    id: 1,
    courseTitle: "React for Beginners",
    courseDescription:
      "Learn the fundamentals of React, including components, hooks, and state management.",
    coursePrice: 49.99,
    isPublished: true,
    discount: 0.15,
    thumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
    courseContent: [
      {
        chapterId: 1,
        chapterOrder: 1,
        chapterTitle: "Introduction to React",
        chapterContent: [
          {
            lectureId: 1,
            lectureTitle: "What is React?",
            lectureDuration: "08:30",
            lectureUrl: "https://example.com/lectures/1",
            isPreviewFree: true,
            lectureOrder: 1,
          },
          {
            lectureId: 2,
            lectureTitle: "Setting up the Development Environment",
            lectureDuration: "12:10",
            lectureUrl: "https://example.com/lectures/2",
            isPreviewFree: false,
            lectureOrder: 2,
          },
        ],
      },
    ],
    educator: {
      id: 101,
      name: "John Doe",
      bio: "Frontend Developer with 8+ years of experience in React and JavaScript.",
    },
    enrolledStudents: [
      {
        studentId: 201,
        name: "Alice Johnson",
        email: "alice@example.com",
        progress: 45,
        enrollmentDate: "2025-03-01T10:00:00Z",
        completedLectures: [1],
      },
    ],
    courseRating: 4.7,
    createdAt: "2025-01-15T10:00:00Z",
    updatedAt: "2025-09-20T14:30:00Z",
  },

  {
    id: 2,
    courseTitle: "Advanced JavaScript",
    courseDescription:
      "Deep dive into closures, async programming, ES6+ features, and optimization techniques.",
    coursePrice: 79.99,
    isPublished: true,
    discount: 0.2,
    thumbnail:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    courseContent: [
      {
        chapterId: 1,
        chapterOrder: 1,
        chapterTitle: "JavaScript Deep Dive",
        chapterContent: [
          {
            lectureId: 1,
            lectureTitle: "Closures Explained",
            lectureDuration: "10:05",
            lectureUrl: "https://example.com/lectures/5",
            isPreviewFree: true,
            lectureOrder: 1,
          },
          {
            lectureId: 2,
            lectureTitle: "Scope & Hoisting",
            lectureDuration: "14:12",
            lectureUrl: "https://example.com/lectures/6",
            isPreviewFree: false,
            lectureOrder: 2,
          },
        ],
      },
    ],
    educator: {
      id: 102,
      name: "Jane Smith",
      bio: "Fullstack Engineer specializing in JavaScript, Node.js, and frontend frameworks.",
    },
    enrolledStudents: [
      {
        studentId: 203,
        name: "Sophia Lee",
        email: "sophia@example.com",
        progress: 20,
        enrollmentDate: "2025-04-01T08:30:00Z",
        completedLectures: [],
      },
    ],
    courseRating: 4.9,
    createdAt: "2025-02-10T09:15:00Z",
    updatedAt: "2025-09-21T11:00:00Z",
  },

  {
    id: 3,
    courseTitle: "UI/UX Design Fundamentals",
    courseDescription:
      "Understand color theory, typography, wireframing, and prototyping with Figma.",
    coursePrice: 59.99,
    isPublished: true,
    discount: 0.1,
    thumbnail:
      "https://images.unsplash.com/photo-1617093727343-374dfb75c6e6?auto=format&fit=crop&w=800&q=80",
    courseContent: [
      {
        chapterId: 1,
        chapterOrder: 1,
        chapterTitle: "Design Basics",
        chapterContent: [
          {
            lectureId: 1,
            lectureTitle: "Principles of Design",
            lectureDuration: "09:15",
            lectureUrl: "https://example.com/lectures/9",
            isPreviewFree: true,
            lectureOrder: 1,
          },
        ],
      },
    ],
    educator: {
      id: 103,
      name: "Emily Clark",
      bio: "UX Designer with a passion for creating user-friendly digital products.",
    },
    enrolledStudents: [
      {
        studentId: 205,
        name: "David Wilson",
        email: "david@example.com",
        progress: 60,
        enrollmentDate: "2025-05-02T11:10:00Z",
        completedLectures: [1],
      },
    ],
    courseRating: 4.6,
    createdAt: "2025-03-01T12:00:00Z",
    updatedAt: "2025-09-22T15:00:00Z",
  },

  {
    id: 4,
    courseTitle: "Data Science with Python",
    courseDescription:
      "Analyze data using Pandas, NumPy, Matplotlib, and build machine learning models.",
    coursePrice: 99.99,
    isPublished: true,
    discount: 0.25,
    thumbnail:
      "https://images.unsplash.com/photo-1581093588401-22e8a7d1a6d1?auto=format&fit=crop&w=800&q=80",
    courseContent: [
      {
        chapterId: 1,
        chapterOrder: 1,
        chapterTitle: "Getting Started with Python",
        chapterContent: [
          {
            lectureId: 1,
            lectureTitle: "Installing Python",
            lectureDuration: "07:30",
            lectureUrl: "https://example.com/lectures/12",
            isPreviewFree: true,
            lectureOrder: 1,
          },
        ],
      },
    ],
    educator: {
      id: 104,
      name: "Mark Johnson",
      bio: "Data Scientist with 10+ years in Python, ML, and AI research.",
    },
    enrolledStudents: [
      {
        studentId: 206,
        name: "Laura Martinez",
        email: "laura@example.com",
        progress: 35,
        enrollmentDate: "2025-06-10T09:30:00Z",
        completedLectures: [1],
      },
    ],
    courseRating: 4.8,
    createdAt: "2025-03-20T09:30:00Z",
    updatedAt: "2025-09-23T13:40:00Z",
  },

  {
    id: 5,
    courseTitle: "Digital Marketing Essentials",
    courseDescription:
      "Learn SEO, content marketing, Google Analytics, and social media strategy.",
    coursePrice: 39.99,
    isPublished: true,
    discount: 0.05,
    thumbnail:
      "https://images.unsplash.com/photo-1608138404887-97fdf6a7d6c6?auto=format&fit=crop&w=800&q=80",
    courseContent: [
      {
        chapterId: 1,
        chapterOrder: 1,
        chapterTitle: "Marketing Basics",
        courseContent: [
          {
            lectureId: 1,
            lectureTitle: "What is Digital Marketing?",
            lectureDuration: "11:20",
            lectureUrl: "https://example.com/lectures/15",
            isPreviewFree: true,
            lectureOrder: 1,
          },
        ],
      },
    ],
    educator: {
      id: 105,
      name: "Olivia White",
      bio: "Marketing strategist helping startups grow with digital channels.",
    },
    enrolledStudents: [
      {
        studentId: 207,
        name: "Chris Evans",
        email: "chris@example.com",
        progress: 80,
        enrollmentDate: "2025-07-01T14:00:00Z",
        completedLectures: [1],
      },
    ],
    courseRating: 4.5,
    createdAt: "2025-04-05T16:00:00Z",
    updatedAt: "2025-09-24T12:00:00Z",
  },

  {
    id: 6,
    courseTitle: "Fullstack Web Development",
    courseDescription:
      "Master frontend and backend development with React, Node.js, Express, and MongoDB.",
    coursePrice: 119.99,
    isPublished: true,
    discount: 0.3,
    thumbnail:
      "https://images.unsplash.com/photo-1517430816045-df4b7de1cd0d?auto=format&fit=crop&w=800&q=80",
    courseContent: [
      {
        chapterId: 1,
        chapterOrder: 1,
        chapterTitle: "Introduction to Fullstack",
        chapterContent: [
          {
            lectureId: 1,
            lectureTitle: "What is Fullstack Development?",
            lectureDuration: "13:45",
            lectureUrl: "https://example.com/lectures/18",
            isPreviewFree: true,
            lectureOrder: 1,
          },
          {
            lectureId: 2,
            lectureTitle: "Project Setup & Tools",
            lectureDuration: "15:30",
            lectureUrl: "https://example.com/lectures/19",
            isPreviewFree: false,
            lectureOrder: 2,
          },
        ],
      },
    ],
    educator: {
      id: 106,
      name: "Daniel Kim",
      bio: "Fullstack Engineer with 12 years of experience in web applications.",
    },
    enrolledStudents: [
      {
        studentId: 208,
        name: "Mia Brown",
        email: "mia@example.com",
        progress: 10,
        enrollmentDate: "2025-08-01T09:00:00Z",
        completedLectures: [],
      },
    ],
    courseRating: 4.9,
    createdAt: "2025-05-10T10:00:00Z",
    updatedAt: "2025-09-25T12:00:00Z",
  },

  {
    id: 7,
    courseTitle: "Cybersecurity Basics",
    courseDescription:
      "Learn ethical hacking, network security, cryptography, and how to secure web applications.",
    coursePrice: 89.99,
    isPublished: true,
    discount: 0.2,
    thumbnail:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    courseContent: [
      {
        chapterId: 1,
        chapterOrder: 1,
        chapterTitle: "Introduction to Cybersecurity",
        chapterContent: [
          {
            lectureId: 1,
            lectureTitle: "What is Cybersecurity?",
            lectureDuration: "09:55",
            lectureUrl: "https://example.com/lectures/21",
            isPreviewFree: true,
            lectureOrder: 1,
          },
          {
            lectureId: 2,
            lectureTitle: "Common Threats & Attacks",
            lectureDuration: "14:25",
            lectureUrl: "https://example.com/lectures/22",
            isPreviewFree: false,
            lectureOrder: 2,
          },
        ],
      },
    ],
    educator: {
      id: 107,
      name: "Sophia Green",
      bio: "Cybersecurity Analyst with expertise in ethical hacking and network defense.",
    },
    enrolledStudents: [
      {
        studentId: 209,
        name: "Liam Taylor",
        email: "liam@example.com",
        progress: 5,
        enrollmentDate: "2025-08-15T11:45:00Z",
        completedLectures: [],
      },
    ],
    courseRating: 4.7,
    createdAt: "2025-06-15T11:30:00Z",
    updatedAt: "2025-09-26T10:30:00Z",
  },
];

import { BookOpen, Video, ClipboardList, Award } from "lucide-react";

 export const stats = [
    { label: "Enrolled Courses", value: "5", icon: BookOpen, color: "text-primary" },
    { label: "Completed Lessons", value: "32", icon: Video, color: "text-secondary" },
    { label: "Pending Exams", value: "3", icon: ClipboardList, color: "text-accent" },
    { label: "Certificates", value: "2", icon: Award, color: "text-chart-1" },
  ]





  
  export const enrolledCourses = [
    { name: "Web Development Fundamentals", progress: 65, nextLesson: "CSS Flexbox", instructor: "Dr. Jane Smith" },
    { name: "Data Science Basics", progress: 40, nextLesson: "Data Visualization", instructor: "Prof. Mike Chen" },
    { name: "Mobile App Development", progress: 80, nextLesson: "State Management", instructor: "Sarah Johnson" },
    { name: "Machine Learning", progress: 25, nextLesson: "Linear Regression", instructor: "Dr. Alex Kumar" },
  ]




 export const upcomingExams = [
    { course: "Web Development", exam: "HTML & CSS Final", date: "March 15, 2024", duration: "2 hours" },
    { course: "Data Science", exam: "Python Basics Quiz", date: "March 18, 2024", duration: "1 hour" },
    { course: "Mobile Development", exam: "React Native Project", date: "March 22, 2024", duration: "3 hours" },
  ]






export const dummyTestimonials = [
  {
    id: 1,
    name: "Amina Mohamed",
    role: "Software Engineering Student",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
    feedback:
      "This platform has completely changed the way I learn. The courses are practical and the instructors are very supportive.",
  },
  {
    id: 2,
    name: "Hassan Ali",
    role: "Junior Web Developer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 4,
    feedback:
      "The React course gave me the confidence to apply for developer jobs. The real-world projects were the best part.",
  },
  {
    id: 3,
    name: "Fatima Yusuf",
    role: "UI/UX Designer",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    rating: 5,
    feedback:
      "Very engaging and practical! I now have a portfolio that I’m proud to share with potential employers.",
  },
  {
    id: 4,
    name: "Mohamed Abdi",
    role: "Fullstack Developer",
    image: "https://randomuser.me/api/portraits/men/71.jpg",
    rating: 4.5,
    feedback:
      "A complete game changer. I went from knowing nothing about coding to building a full MERN stack project.",
  },
  {
    id: 5,
    name: "Layla Ahmed",
    role: "Data Analyst Intern",
    image: "https://randomuser.me/api/portraits/women/23.jpg",
    rating: 5,
    feedback:
      "The data science course helped me land an internship. The examples and exercises were very relevant to real jobs.",
  },
];




// export const dummyStudent = {
//   id: "stu-001",
//   name: "John Doe",
//   role: "student",
//   email: "john@student.com",
// };

// export const dummyEducator = {
//   id: "edu-001",
//   name: "Jane Smith",
//   role: "educator",
//   email: "jane@educator.com",
//   expertise: "Web Development",
//   coursesTaught: 5,
// };


