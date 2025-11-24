import { createContext, useContext, useEffect, useState } from "react";
import { dummyCourses } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import humanizeDuration from "humanize-duration";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const currency = import.meta.env.VITE_CURRENCY;
  const [allCourses, setAllCourses] = useState([]);

  const navigate = useNavigate()

  // fetch all courses
  const fetchAllCourses = async () => {
    setAllCourses(dummyCourses);
  };



//   function to calculate rating

const calculateRatings = (course) => {
    // Add safety checks for course and courseRatings
    if (!course || !course.courseRatings || course.courseRatings.length === 0) {
        return 0;
    }
    
    let totalRating = 0
    course.courseRatings.forEach(rating => {
        totalRating += rating.rating
    })
    return totalRating / course.courseRatings.length
}



// Function to calculate chapterTime 

const calculateChapterTime = (chapter) => {
    let time = 0
    chapter.chapterContent.map((lecture) => time += lecture.lectureDuration)

    return humanizeDuration(time * 60 * 1000, {units: ["h", "m"]})
}



// function to calculate course duration 

const calculateCourseDuration = (course) => {
    let time = 0 

    course.courseContent.map((chapter) => chapter.chapterContent.map((lecture) => time += lecture.lectureDuration))
    
    return humanizeDuration(time * 60 * 1000, {units: ["h", "m"]})

}


// function calculate to no of lecture is the course 

const calculateNoOfLecture = (course) => {
    let totalLecture = 0
    course.courseContent.forEach(chapter => {
        if(Array.isArray(chapter.chapterContent)){
            totalLecture += chapter.chapterContent.length;
        }
    })
    return totalLecture
}


  useEffect(() => {
    fetchAllCourses();
  }, []);

  const value = {
    currency,
    allCourses,
    navigate,
    calculateRatings,
    calculateNoOfLecture,
    calculateChapterTime,
    calculateCourseDuration
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};

// ✅ custom hook OUTSIDE the provider
export const useAppContext = () => {
  return useContext(AppContext);
};
