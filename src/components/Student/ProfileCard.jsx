import React from "react";

function ProfileCard({ student }) {
  return (
    <div className="bg-white shadow rounded-lg p-6 space-y-4">
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <p><strong>Enrolled Courses:</strong> {student.enrolledCourses}</p>
    </div>
  );
}

export default ProfileCard;
