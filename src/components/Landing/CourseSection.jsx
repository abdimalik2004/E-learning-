import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../../Context/AppContext";
import CourseCard from "./CourseCard";

function CourseSection() {
  const { allCourses } = useContext(AppContext);

  return (
    <section className="py-16 px-4 sm:px-8 md:px-20 lg:px-40 bg-gray-50">
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Learn from the best
        </h1>
        <p className="text-sm sm:text-base text-gray-600 mt-3 max-w-3xl mx-auto">
          Discover our top-rated courses across various categories. From coding and design to
          business and wellness, our courses are crafted to deliver results.
        </p>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {allCourses.slice(0, 4).map((course, index) => (
          <CourseCard key={course._id || index} course={course} />
        ))}
      </div>

      {/* Show all Courses button - Only show if there are more courses */}
      {allCourses.length > 4 && (
        <div className="flex justify-center mt-12">
          <Link
            to="/courses"
            onClick={() => window.scrollTo(0, 0)}
            className="text-gray-700 border border-gray-300 px-8 py-3 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 font-medium"
          >
            View All Courses
          </Link>
        </div>
      )}
    </section>
  );
}

export default CourseSection;
