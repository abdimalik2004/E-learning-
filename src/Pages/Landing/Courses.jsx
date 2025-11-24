import React from "react";
import { dummyCourses } from "../../assets/assets";
import NavBar from "../../components/Landing/NavBar";
import CourseCard from "../../components/Landing/CourseCard";

function Courses() {
  return (
    <div>
      <NavBar />
      <div className="px-6 md:px-20 py-10 ">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Our Courses</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dummyCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Courses;
