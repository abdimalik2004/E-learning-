import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate login - accept any email/password
    setTimeout(() => {
      navigate('/student/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-[1220px] mx-auto">
        <div className="bg-white p-8 rounded-[16px] shadow-lg w-full max-w-md mx-auto border border-slate-200">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Welcome Back</h2>
            <p className="text-slate-600 font-poppins">
              Sign in to your academic portal
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 font-poppins mb-2">
                School Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="block w-full px-4 py-3 border border-slate-300 rounded-[8px] shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 font-poppins bg-slate-50"
                placeholder="student@university.edu"
                aria-label="Enter your school email"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-slate-700 font-poppins mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="block w-full px-4 py-3 border border-slate-300 rounded-[8px] shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 font-poppins bg-slate-50"
                placeholder="Enter your password"
                aria-label="Enter your password"
              />
            </div>
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-[8px] p-3">
                <p className="text-red-600 text-sm font-poppins" role="alert">
                  {error}
                </p>
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white py-3 px-4 rounded-[8px] hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 disabled:opacity-50 font-serif font-bold shadow-lg transition-colors"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
          <div className="mt-6 text-center space-y-2">
            <a href="#" className="text-amber-600 hover:text-amber-700 font-poppins text-sm" title="Reset your password using your school email. Contact IT if you need help.">
              Forgot password?
            </a>
            <p className="text-slate-500 font-poppins text-sm">
              Don't have an account?{' '}
              <Link to="/signup" className="text-amber-600 hover:text-amber-700 font-semibold">
                Sign up here
              </Link>
            </p>
            <p className="text-xs text-slate-400 font-poppins">
              Demo: Any email and password will work
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;