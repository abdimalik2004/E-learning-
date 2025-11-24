import { ArrowRight } from "lucide-react";
import {Link} from 'react-router-dom'
function NavBar() {

 
  return (
      
      <nav className="flex justify-between items-center px-8 md:px-20 py-5 shadow-md w-full bg-white sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-cyan-600">EduLearn</h1>
        <ul className="hidden md:flex gap-8 text-xl text-gray-700  font-roboto font-bold">
          <Link to='/'>
          <li className="hover:text-cyan-600 cursor-pointer">Home</li>
          </Link>
          <Link to = '/about'>
          <li className="hover:text-cyan-600 cursor-pointer">About</li>
          </Link>
          <Link to='/courses'>
          <li className="hover:text-cyan-600 cursor-pointer">Courses</li>
          </Link>
        </ul>
        <div className="hidden md:flex gap-4">
          <button variant="outline">Sign In</button>
           <button className="inline-flex items-center justify-center bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-medium transition-colors group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
        
        </div>
        </nav>
        

  );
}

export default NavBar;
