import React from 'react'
import {Route, Routes, Navigate} from 'react-router-dom'
import Home from './Pages/Landing/Home'
import About from './Pages/Landing/About'
import Courses from './Pages/Landing/Courses'
import CourseDetails from './Pages/Landing/CourseDetails'
import Login from './Pages/Landing/Login'
import SignUpPage from './Pages/Landing/SignUpPage'

// Admin
import Admin from './Pages/Admin/Admin'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import UserManagementPage from './Pages/Admin/ManageUsers'
import AdminReportsPage from './Pages/Admin/Reports'



// Intructor

// import 


// student
import Student from './Pages/Student/Student';
import StudentDashboard from './Pages/Student/StudentDashboard';
import Exams from './Pages/Student/Exams';
import Profile from './Pages/Student/Profile';
import Lessons from './Pages/Student/Lessons'
import Settings from './Pages/Student/Settings'
import Enroll from './Pages/Student/Enroll'
import Payment from './Pages/Student/Payment'
function App() {
  return (
    <div className='text-default min-h-screen bg-white font-sans'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='about' element={<About />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/courses/:id' element={<CourseDetails />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<SignUpPage />} />

{/* instructor routes  */}
         {/* <Route path="/educator" element={<Educator />}>
          <Route path="dashboard" element={<InstructorDashboard />} />
          <Route path="add-course" element={<AddCourse />} />
          <Route path="my-courses" element={<MyInstructorCourses />} />
          <Route path="students-enrolled" element={<StudentsEnrolled />} />
        </Route> */}

{/* Admin routes */}
       <Route path="/admin" element={<Admin />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="manage-users" element={<UserManagementPage  />} />
          <Route path="reports" element={<AdminReportsPage/>} />
        </Route>


      {/* Student */}
    <Route path="/student" element={<Student/>}>
      <Route path="dashboard" element={<StudentDashboard />} />
      <Route path="exams" element={<Exams />} />
      <Route path="profile" element={<Profile />} />
      <Route path="lessons" element={<Lessons />} />
      <Route path='settings' element= {<Settings/>}/>
      <Route path='enroll' element={<Enroll />} />
      <Route path='payment' element={<Payment />} />
    </Route>

      </Routes>
    </div>
  )
}

export default App
