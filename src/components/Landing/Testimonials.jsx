import React from 'react'

function Testimonials() {
  return (
    <section className="w-full px-4 sm:px-8 md:px-20 py-16 md:py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          What Our Students Say
        </h3>
        <p className="text-lg text-gray-600 leading-relaxed">
          Hear from our learners about their transformative journey and success stories
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          { 
            name: "Sarah M.", 
            feedback: "This platform completely changed my career path! The instructors are amazing and the content is incredibly practical.",
            role: "Software Developer"
          },
          { 
            name: "James K.", 
            feedback: "The courses are engaging, well-structured, and directly applicable to real-world scenarios. Highly recommended!",
            role: "UX Designer"
          },
          { 
            name: "Amina L.", 
            feedback: "I loved the flexibility of learning at my own pace while still getting support when needed. Life-changing experience!",
            role: "Data Analyst"
          },
        ].map((t, i) => (
          <div 
            key={i} 
            className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 group"
          >
            {/* Quote Icon */}
            <div className="text-blue-500 text-4xl mb-4 opacity-80">"</div>
            
            {/* Feedback */}
            <p className="text-gray-700 leading-relaxed mb-6 text-lg italic">
              {t.feedback}
            </p>

            {/* Student Info */}
            <div className="border-t border-gray-100 pt-4">
              <h5 className="font-bold text-gray-900 text-lg">{t.name}</h5>
              <p className="text-blue-600 text-sm font-medium">{t.role}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center mt-4">
              {[...Array(5)].map((_, starIndex) => (
                <span key={starIndex} className="text-amber-500 text-lg">⭐</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Optional Stats */}
      <div className="text-center mt-16">
        <div className="inline-flex items-center gap-8 text-sm text-gray-600">
          <span className="font-semibold text-gray-900">4.9/5</span>
          <span>•</span>
          <span>2,000+ Reviews</span>
          <span>•</span>
          <span>98% Satisfaction</span>
        </div>
      </div>
    </section>
  )
}

export default Testimonials