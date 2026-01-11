import { NavLink, useNavigate } from "react-router-dom";
import {useRecoilValue} from 'recoil'
import { noofitemsincart, userRole } from "../store/atom";

function Navbar() {
  const navigate = useNavigate();
const noofitemsincartfinal = useRecoilValue(noofitemsincart);
  const currentUserRole = useRecoilValue(userRole);

  return (
    <nav className="bg-[#DDE5D7] text-[#3E4A3D] fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain cursor-pointer" onClick={() => navigate('/home')} />
            <p
              className="text-2xl font-bold tracking-tight text-[#3E4A3D] cursor-pointer"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              onClick={() => navigate('/home')}
            >
              Crop Compass
            </p>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6">
            <NavLink
              to="/home"
              className="text-sm font-medium hover:text-teal-700 transition-colors"
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className="text-sm font-medium hover:text-teal-700 transition-colors"
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className="text-sm font-medium hover:text-teal-700 transition-colors"
            >
              Contact
            </NavLink>
            <NavLink
              to="/help"
              className="text-sm font-medium hover:text-teal-700 transition-colors"
            >
              Help
            </NavLink>
            
          </div>

          {/* Profile and Cart Buttons */}
          {currentUserRole !== "seller" && (
            <div className="hidden md:flex items-center space-x-4">
              <button
                className="px-4 py-2 bg-[#8FA189] text-white font-semibold rounded-md hover:bg-[#8FA189]/80 transition text-sm"
                onClick={() => navigate('/myorders')}
              >
                My Orders
              </button>
              {/* Cart Button */}
              <button
                className="px-4 py-2 bg-[#8FA189] text-white font-semibold rounded-md hover:bg-[#8FA189]/80 transition text-sm"
                onClick={() => navigate('/cart')}
              >
                Cart ({noofitemsincartfinal})
              </button>

              {/* Profile Button */}
              <button
                className="px-4 py-2 bg-[#8FA189] text-white font-semibold rounded-md hover:bg-[#8FA189]/80 transition text-sm"
                onClick={() => navigate('/profile')}
              >
                Profile
              </button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              className="text-[#3E4A3D] hover:text-teal-700 focus:outline-none"
              aria-label="Open menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}




export default Navbar;