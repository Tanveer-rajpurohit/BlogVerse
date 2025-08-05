import { Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import HomePage from "./pages/HomePage"
import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/SignupPage"
import CreatePostPage from "./pages/CreatePostPage"
import ProfilePage from "./pages/ProfilePage"
import PostDetailPage from "./pages/PostDetailPage"
import ProtectedRoute from "./components/ProtectedRoute"
import EditPostPage from "./pages/EditPostPage"
import EditProfilePage from "./pages/EditProfilePage"
import BlogsPage from "./pages/BlogsPage"
import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/profile/:userId" element={<ProfilePage />} />
          <Route path="/post/:postId" element={<PostDetailPage />} />

          <Route
            path="/create-post"
            element={
              <ProtectedRoute>
                <CreatePostPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/post/edit/:postId"
            element={
              <ProtectedRoute>
                <EditPostPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/edit-profile"
            element={
              <ProtectedRoute>
                <EditProfilePage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <footer className="glass-effect text-center py-8 border-t border-white/30">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-sm text-gray-600 font-medium">
            &copy; {new Date().getFullYear()} BlogVerse. Crafted with ❤️ for storytellers worldwide
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
