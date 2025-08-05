
import { Link, NavLink } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { LogOut, PlusSquare, BookOpen, Home, Info, Mail, Menu, X } from 'lucide-react'
import { useState } from "react"

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 font-medium transition-all duration-200 px-4 py-2 rounded-lg text-sm ${
      isActive
        ? "text-blue-600 bg-blue-50"
        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
    }`

  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 font-medium transition-all duration-200 px-4 py-3 rounded-lg w-full text-sm ${
      isActive
        ? "text-blue-600 bg-blue-50"
        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
    }`

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <>
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link
              to="/"
              className="text-xl font-bold flex items-center gap-2 text-gray-900 hover:text-blue-600 transition-colors duration-200"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <BookOpen className="text-white" size={16} />
              </div>
              BlogVerse
            </Link>

            <nav className="hidden lg:flex items-center space-x-1">
              <NavLink to="/" className={navLinkClass}>
                <Home size={16} /> Home
              </NavLink>
              <NavLink to="/blogs" className={navLinkClass}>
                <BookOpen size={16} /> Blog
              </NavLink>
              <NavLink to="/about" className={navLinkClass}>
                <Info size={16} /> About
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                <Mail size={16} /> Contact
              </NavLink>
              {isAuthenticated && (
                <NavLink to="/create-post" className={navLinkClass}>
                  <PlusSquare size={16} /> Write
                </NavLink>
              )}
            </nav>

            <div className="hidden lg:flex items-center space-x-3">
              {isAuthenticated && user ? (
                <div className="flex items-center space-x-3">
                  <Link
                    to={`/profile/${user._id}`}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-gray-50"
                  >
                    <img
                      src={`${API_BASE_URL}${user.profilePicture}`}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover border border-gray-200"
                    />
                    <span className="font-medium text-sm hidden xl:inline">{user.name}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-50 transition-all duration-200"
                    title="Logout"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-gray-900 font-medium px-4 py-2 rounded-lg hover:bg-gray-50 transition-all duration-200 text-sm"
                  >
                    Sign in
                  </Link>
                  <Link 
                    to="/signup" 
                    className="bg-blue-600 text-white font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm"
                  >
                    Get started
                  </Link>
                </div>
              )}
            </div>

            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-50 transition-all duration-200"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/20" onClick={toggleMobileMenu}></div>
          <div className="fixed top-16 left-0 right-0 bg-white border-b border-gray-200 p-4">
            <nav className="space-y-1">
              <NavLink to="/" className={mobileNavLinkClass} onClick={toggleMobileMenu}>
                <Home size={18} /> Home
              </NavLink>
              <NavLink to="/blogs" className={mobileNavLinkClass} onClick={toggleMobileMenu}>
                <BookOpen size={18} /> Blog
              </NavLink>
              <NavLink to="/about" className={mobileNavLinkClass} onClick={toggleMobileMenu}>
                <Info size={18} /> About
              </NavLink>
              <NavLink to="/contact" className={mobileNavLinkClass} onClick={toggleMobileMenu}>
                <Mail size={18} /> Contact
              </NavLink>
              {isAuthenticated && (
                <NavLink to="/create-post" className={mobileNavLinkClass} onClick={toggleMobileMenu}>
                  <PlusSquare size={18} /> Write
                </NavLink>
              )}
            </nav>

            <div className="mt-4 pt-4 border-t border-gray-200">
              {isAuthenticated && user ? (
                <div className="space-y-2">
                  <Link
                    to={`/profile/${user._id}`}
                    className="flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-colors duration-200 px-4 py-3 rounded-lg hover:bg-gray-50"
                    onClick={toggleMobileMenu}
                  >
                    <img
                      src={`${API_BASE_URL}${user.profilePicture}`}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover border border-gray-200"
                    />
                    <div>
                      <span className="font-medium text-sm block">{user.name}</span>
                      <span className="text-xs text-gray-500">View Profile</span>
                    </div>
                  </Link>
                  <button
                    onClick={() => {
                      logout()
                      toggleMobileMenu()
                    }}
                    className="flex items-center gap-3 text-red-600 hover:text-red-700 transition-colors duration-200 px-4 py-3 rounded-lg hover:bg-red-50 w-full text-sm"
                  >
                    <LogOut size={18} />
                    <span className="font-medium">Sign out</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link
                    to="/login"
                    className="block text-center text-gray-600 hover:text-gray-900 font-medium px-4 py-3 rounded-lg hover:bg-gray-50 transition-all duration-200 text-sm"
                    onClick={toggleMobileMenu}
                  >
                    Sign in
                  </Link>
                  <Link 
                    to="/signup" 
                    className="block text-center bg-blue-600 text-white font-medium px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm" 
                    onClick={toggleMobileMenu}
                  >
                    Get started
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
