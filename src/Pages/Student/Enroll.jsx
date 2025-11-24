import React, { useState } from 'react';

const Enroll = () => {
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [step, setStep] = useState('landing'); // landing, selection, review, confirmation
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Mock courses data
  const availableCourses = [
    { id: 1, name: 'Math 101', capacity: 25, remaining: 3 },
    { id: 2, name: 'English 201', capacity: 20, remaining: 5 },
    { id: 3, name: 'Science 301', capacity: 15, remaining: 0 },
  ];

  const handleCourseToggle = (courseId) => {
    setSelectedCourses(prev =>
      prev.includes(courseId)
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const handleSubmit = () => {
    // Mock validation
    const fullCourses = availableCourses.filter(c => selectedCourses.includes(c.id) && c.remaining === 0);
    if (fullCourses.length > 0) {
      setError('Enrollment failed: one or more selected courses are full.');
      return;
    }
    setError('');
    setSuccess('Enrollment submitted successfully. You are enrolled in the selected courses.');
    setStep('confirmation');
  };

  const renderLanding = () => (
    <div className="max-w-[1220px] ml-30 mx-auto p-6">
      {/* Student Header */}
      <div className="bg-white rounded-[16px] shadow-lg p-6 mb-8 border border-slate-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src="https://via.placeholder.com/80" alt="Profile" className="w-16 h-16 rounded-full border-2 border-amber-500" />
            <div>
              <h1 className="text-2xl font-serif font-bold text-slate-900">Abdullahi M</h1>
              <p className="text-slate-600 font-poppins">ID: STU2024001 | Computer Science | Junior</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500 font-poppins">{new Date().toLocaleDateString()}</p>
            <p className="text-sm text-slate-500 font-poppins">{new Date().toLocaleTimeString()}</p>
          </div>
        </div>
        {/* Progress Tracker */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-poppins text-slate-700">Enrollment Progress</span>
            <span className="text-sm font-poppins text-slate-700">75%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div className="bg-amber-500 h-2 rounded-full" style={{ width: '75%' }}></div>
          </div>
        </div>
      </div>

      <h1 className="text-3xl font-serif font-bold text-slate-900 mb-4 text-center">Course Enrollment</h1>
      <p className="text-center text-slate-700 font-poppins mb-8">
        Complete enrollment to secure your place in classes for the coming term.
      </p>
      <div className="text-center">
        <button
          onClick={() => setStep('selection')}
          className="bg-slate-900 text-white px-8 py-3 rounded-[16px] font-serif font-bold shadow-lg hover:bg-slate-800 transition-colors"
        >
          Enroll Now
        </button>
      </div>
    </div>
  );

  const renderSelection = () => (
    <div className="max-w-[1220px] ml-30 mx-auto p-6">
      <h2 className="text-2xl font-serif font-bold text-slate-900 mb-4">Choose Courses</h2>
      <p className="text-slate-700 font-poppins mb-6">
        Choose courses, review schedules, and submit your enrollment.
      </p>
      <div className="space-y-4">
        {availableCourses.map(course => (
          <div key={course.id} className="bg-white border border-slate-200 p-4 rounded-[16px] flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
            <div>
              <h3 className="font-poppins font-semibold text-slate-900">{course.name}</h3>
              <p className="text-sm text-slate-600 font-poppins">
                Seats remaining: {course.remaining} — enroll now to reserve your place.
              </p>
            </div>
            <input
              type="checkbox"
              checked={selectedCourses.includes(course.id)}
              onChange={() => handleCourseToggle(course.id)}
              disabled={course.remaining === 0}
              className="w-5 h-5 text-amber-500 bg-slate-100 border-slate-300 rounded focus:ring-amber-500 focus:ring-2"
            />
          </div>
        ))}
      </div>
      <div className="mt-6 flex space-x-4">
        <button
          onClick={() => setStep('landing')}
          className="bg-slate-500 text-white px-6 py-2 rounded-[16px] font-poppins hover:bg-slate-600 transition-colors"
        >
          Back
        </button>
        <button
          onClick={() => setStep('review')}
          className="bg-amber-500 text-white px-6 py-2 rounded-[16px] font-poppins hover:bg-amber-600 transition-colors"
        >
          Review & Submit
        </button>
      </div>
    </div>
  );

  const renderReview = () => (
    <div className="max-w-[1220px] ml-30 mx-auto p-6">
      <h2 className="text-2xl font-serif font-bold text-slate-900 mb-4">Review Enrollment</h2>
      <p className="text-slate-700 font-poppins mb-6">
        To enroll for the term, select your courses carefully. Speak with your advisor if you require guidance before submitting.
      </p>
      <div className="bg-white rounded-[16px] shadow-lg p-6 mb-6 border border-slate-200">
        <h3 className="font-poppins font-semibold text-slate-900 mb-4">Selected Courses</h3>
        <ul className="space-y-2">
          {selectedCourses.map(id => {
            const course = availableCourses.find(c => c.id === id);
            return (
              <li key={id} className="flex items-center justify-between bg-slate-50 p-3 rounded-[8px]">
                <span className="font-poppins text-slate-800">{course.name}</span>
                <span className="text-sm text-slate-600 font-poppins">Capacity: {course.capacity}</span>
              </li>
            );
          })}
        </ul>
      </div>
      {error && <p className="text-red-600 font-poppins mb-4 bg-red-50 p-3 rounded-[8px] border border-red-200">{error}</p>}
      <div className="flex space-x-4">
        <button
          onClick={() => setStep('selection')}
          className="bg-slate-500 text-white px-6 py-2 rounded-[16px] font-poppins hover:bg-slate-600 transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="bg-green-600 text-white px-6 py-2 rounded-[16px] font-poppins hover:bg-green-700 transition-colors"
        >
          Enroll
        </button>
      </div>
    </div>
  );

  const renderConfirmation = () => (
    <div className="max-w-[1220px] ml-30 mx-auto p-6 text-center">
      <div className="bg-white rounded-[16px] shadow-lg p-8 mb-6 border border-slate-200">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-serif font-bold text-slate-900 mb-4">Enrollment Complete</h2>
        <p className="text-green-600 font-poppins mb-4 text-lg">{success}</p>
        <p className="text-slate-700 font-poppins">
          A confirmation email has been sent to your school address.
        </p>
      </div>
      <button
        onClick={() => setStep('landing')}
        className="bg-slate-900 text-white px-8 py-3 rounded-[16px] font-serif font-bold shadow-lg hover:bg-slate-800 transition-colors"
      >
        Back to Dashboard
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {step === 'landing' && renderLanding()}
      {step === 'selection' && renderSelection()}
      {step === 'review' && renderReview()}
      {step === 'confirmation' && renderConfirmation()}
    </div>
  );
};

export default Enroll;