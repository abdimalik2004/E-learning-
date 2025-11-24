import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../../Context/AppContext";

function CourseDetails() {
  const { id } = useParams();
  const [courseData, setCourseData] = useState(null);
  
  const { allCourses, calculateRatings, calculateChapterTime, calculateCourseDuration, calculateNoOfLecture } = useContext(AppContext);

  useEffect(() => {
    if (allCourses && allCourses.length > 0) {
      const findCourse = allCourses.find(course => String(course.id) === id);
      setCourseData(findCourse);
    }
  }, [allCourses, id]);

  if (!courseData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">😔</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course Not Found</h2>
          <p className="text-gray-600">The course you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  // Use functions from AppContext
  const discountedPrice = courseData.coursePrice - (courseData.discount * courseData.coursePrice) / 100;
  const totalDuration = calculateCourseDuration(courseData);
  const totalLectures = calculateNoOfLecture(courseData);
  const courseRating = calculateRatings(courseData);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Course Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="p-8">
            {/* Course Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              {courseData.courseTitle}
            </h1>
            
            {/* Course Description */}
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {courseData.courseDescription}
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-6 items-center">
              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <span className="text-amber-500 text-xl">⭐</span>
                  <span className="text-lg font-bold text-gray-900">{courseRating}</span>
                </div>
                <span className="text-gray-500">Rating</span>
              </div>

              {/* Students Enrolled */}
              <div className="flex items-center gap-2">
                <span className="text-blue-500 text-xl">👥</span>
                <span className="text-lg font-bold text-gray-900">
                  {courseData.enrolledStudents.length}
                </span>
                <span className="text-gray-500">Students</span>
              </div>

              {/* Duration */}
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-xl">⏱️</span>
                <span className="text-lg font-bold text-gray-900">
                  {totalDuration}
                </span>
                <span className="text-gray-500">Duration</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Course Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Content</h2>
              
              {/* Course Chapters */}
              <div className="space-y-4">
                {courseData.courseContent?.map((chapter, chapterIndex) => (
                  <div key={chapter.chapterId} className="border border-gray-200 rounded-lg overflow-hidden">
                    {/* Chapter Header */}
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-gray-900 text-lg">
                          {chapter.chapterOrder}. {chapter.chapterTitle}
                        </h3>
                        <span className="text-sm text-gray-500">
                          {chapter.chapterContent?.length || 0} lectures • {calculateChapterTime(chapter)}
                        </span>
                      </div>
                    </div>

                    {/* Lectures List */}
                    <div className="divide-y divide-gray-100">
                      {chapter.chapterContent?.map((lecture, lectureIndex) => (
                        <div key={lecture.lectureId} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                <span className="text-blue-600 text-sm font-semibold">
                                  {lecture.lectureOrder}
                                </span>
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <h4 className="font-medium text-gray-900">{lecture.lectureTitle}</h4>
                                  {lecture.isPreviewFree && (
                                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">
                                      PREVIEW
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm text-gray-500 mt-1">{lecture.lectureDuration}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-sm text-gray-500">{lecture.lectureDuration}</span>
                              <span className="text-blue-500">▶</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Fallback if no course content */}
                {(!courseData.courseContent || courseData.courseContent.length === 0) && (
                  <div className="text-center py-8">
                    <div className="text-gray-400 text-4xl mb-4">📚</div>
                    <p className="text-gray-500">Course content coming soon</p>
                  </div>
                )}
              </div>
            </div>

            {/* Educator Info */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About the Educator</h2>
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {courseData.educator.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{courseData.educator.name}</h3>
                  <p className="text-gray-600 mt-2 leading-relaxed">{courseData.educator.bio}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              {/* Course Thumbnail */}
              <img 
                src={courseData.thumbnail} 
                alt={courseData.courseTitle}
                className="w-full aspect-video object-cover rounded-xl mb-4"
              />
              
              {/* Price */}
              <div className="text-center mb-6">
                {courseData.discount > 0 ? (
                  <>
                    <div className="text-3xl font-bold text-gray-900">
                      ${discountedPrice.toFixed(2)}
                    </div>
                    <div className="text-sm text-gray-500 line-through">
                      ${courseData.coursePrice.toFixed(2)}
                    </div>
                    <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold mt-2">
                      {Math.round(courseData.discount * 100)}% OFF
                    </div>
                  </>
                ) : (
                  <div className="text-3xl font-bold text-gray-900">
                    ${courseData.coursePrice.toFixed(2)}
                  </div>
                )}
              </div>

              {/* Enroll Button */}
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-colors duration-200 mb-4">
                Enroll Now
              </button>

              {/* Course Includes */}
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900 mb-2">This course includes:</h3>
                <div className="flex items-center gap-3 text-gray-700">
                  <span className="text-blue-500">🎥</span>
                  <span>{totalDuration} on-demand video</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <span className="text-green-500">📚</span>
                  <span>{totalLectures} lectures</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <span className="text-purple-500">📱</span>
                  <span>Full lifetime access</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <span className="text-amber-500">📄</span>
                  <span>Certificate of completion</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;