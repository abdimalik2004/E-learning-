import React from "react"
import { useAppContext } from "../../Context/AppContext"
import { Link } from "react-router-dom"
import { Star, Clock, Users } from "lucide-react"

function CourseCard({ course }) {
  const { currency } = useAppContext()

  // Calculate discounted price
  const finalPrice = (
    course.coursePrice -
    (course.discount * course.coursePrice) / 100
  ).toFixed(2)

  return (
    <Link
      to={`/courses/${course.id}`}
      onClick={() => window.scrollTo(0, 0)}
      className="group block rounded-xl border border-gray-200 bg-white overflow-hidden hover:shadow-lg hover:border-blue-300 transition-all duration-300"
    >
      {/* Thumbnail */}
      <div className="aspect-video overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.courseTitle}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Details */}
      <div className="p-5 space-y-3">
        {/* Top Row: Level + Rating */}
        <div className="flex items-center justify-between">
          <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full text-xs font-medium">
            {course.level || "Beginner"}
          </span>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="h-4 w-4 fill-amber-500" />
            <span className="text-sm font-semibold">{course.rating || "4.5"}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {course.courseTitle}
        </h3>

        {/* Educator */}
        <p className="text-sm text-gray-600">By {course.educator.name}</p>

        {/* Duration + Students */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{course.duration || "8h 30m"}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{course.students?.toLocaleString() || 0} students</span>
          </div>
        </div>

        {/* Price + Discount */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <p className="text-xl font-bold text-gray-900">
              {currency}{finalPrice}
            </p>
            {course.discount > 0 && (
              <span className="text-sm text-gray-500 line-through">
                {currency}{course.coursePrice.toFixed(2)}
              </span>
            )}
          </div>
          {course.discount > 0 && (
            <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-bold">
              {course.discount}% OFF
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default CourseCard
