import React from 'react';
import { SignUp } from '@clerk/clerk-react';
import { GraduationCap, BookOpen, Users } from 'lucide-react';

const SignUpPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-4 py-8">
      <div className="max-w-[1220px] mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-serif font-bold text-slate-900">Academic Portal</h1>
          </div>
          <p className="text-lg text-slate-600 font-poppins max-w-2xl mx-auto">
            Join thousands of students in their educational journey. Create your account to access courses, track progress, and connect with educators.
          </p>
        </div>

        {/* Feature Highlights */}
        <div className="grid md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-[16px] shadow-sm border border-slate-200 text-center">
            <BookOpen className="w-8 h-8 text-amber-500 mx-auto mb-3" />
            <h3 className="font-serif font-semibold text-slate-900 mb-2">Quality Education</h3>
            <p className="text-sm text-slate-600 font-poppins">Access comprehensive courses designed by expert educators</p>
          </div>
          <div className="bg-white p-6 rounded-[16px] shadow-sm border border-slate-200 text-center">
            <Users className="w-8 h-8 text-amber-500 mx-auto mb-3" />
            <h3 className="font-serif font-semibold text-slate-900 mb-2">Community Learning</h3>
            <p className="text-sm text-slate-600 font-poppins">Connect with peers and instructors in a collaborative environment</p>
          </div>
          <div className="bg-white p-6 rounded-[16px] shadow-sm border border-slate-200 text-center">
            <GraduationCap className="w-8 h-8 text-amber-500 mx-auto mb-3" />
            <h3 className="font-serif font-semibold text-slate-900 mb-2">Track Progress</h3>
            <p className="text-sm text-slate-600 font-poppins">Monitor your academic achievements and milestones</p>
          </div>
        </div>

        {/* SignUp Form */}
        <div className="bg-white p-8 rounded-[16px] shadow-lg w-full max-w-md mx-auto border border-slate-200">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Create Account</h2>
            <p className="text-slate-600 font-poppins">
              Start your learning journey today
            </p>
          </div>
          <SignUp
            path="/signup"
            routing="path"
            signInUrl="/login"
            redirectUrl="/student/dashboard"
            appearance={{
              elements: {
                formButtonPrimary: 'bg-slate-900 hover:bg-slate-800 text-white font-serif font-bold rounded-[12px] shadow-lg transition-colors py-3',
                card: 'shadow-none bg-transparent p-0',
                headerTitle: 'hidden',
                headerSubtitle: 'hidden',
                formFieldLabel: 'font-poppins font-semibold text-slate-700 mb-2 block',
                formFieldInput: 'font-poppins border-slate-300 rounded-[12px] bg-slate-50 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 px-4 py-3 w-full transition-colors',
                footerActionLink: 'font-poppins text-amber-600 hover:text-amber-700 font-semibold',
                formButtonReset: 'font-poppins text-slate-600 hover:text-slate-800',
                identityPreviewEditButton: 'font-poppins text-amber-600 hover:text-amber-700',
                alert: 'font-poppins bg-red-50 border border-red-200 text-red-700 rounded-[8px] p-3',
                dividerLine: 'bg-slate-200',
                dividerText: 'font-poppins text-slate-500 bg-white px-2',
                socialButtonsBlockButton: 'font-poppins border-slate-300 hover:bg-slate-50 rounded-[12px] py-3 transition-colors',
                socialButtonsBlockButtonText: 'font-poppins font-medium',
                otpCodeFieldInput: 'font-mono text-center text-lg tracking-widest border-slate-300 rounded-[8px] bg-slate-50 focus:ring-2 focus:ring-amber-500',
                formFieldError: 'font-poppins text-red-600 text-sm mt-1',
                formFieldSuccess: 'font-poppins text-green-600 text-sm mt-1',
              },
              layout: {
                socialButtonsPlacement: 'bottom',
                socialButtonsVariant: 'blockButton',
              },
            }}
          />
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-slate-500 font-poppins">
            By creating an account, you agree to our{' '}
            <a href="#" className="text-amber-600 hover:text-amber-700 font-semibold">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-amber-600 hover:text-amber-700 font-semibold">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;