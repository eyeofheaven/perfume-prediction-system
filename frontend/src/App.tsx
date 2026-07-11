import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { AnimatePresence } from 'framer-motion'
import { Suspense, lazy } from 'react'

import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import ProtectedRoute from './routes/ProtectedRoute'
import LoadingScreen from './components/LoadingScreen'

// Lazy load pages for code splitting
const Home = lazy(() => import('./pages/Home/Home'))
const Discover = lazy(() => import('./pages/Discover/Discover'))
const RecommendationWizard = lazy(() => import('./pages/RecommendationWizard/RecommendationWizard'))
const PerfumeDetails = lazy(() => import('./pages/PerfumeDetails/PerfumeDetails'))
const ComparePerfumes = lazy(() => import('./pages/ComparePerfumes/ComparePerfumes'))
const Favorites = lazy(() => import('./pages/Favorites/Favorites'))
const History = lazy(() => import('./pages/History/History'))
const Profile = lazy(() => import('./pages/Profile/Profile'))
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'))
const Admin = lazy(() => import('./pages/Admin/Admin'))
const Login = lazy(() => import('./pages/Auth/Login'))
const Register = lazy(() => import('./pages/Auth/Register'))
const IndianAdvisor = lazy(() => import('./pages/IndianAdvisor/IndianAdvisor'))

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        {/* Aurora background effect */}
        <div className="aurora-bg" aria-hidden="true" />
        

        <div className="relative z-10 min-h-screen flex flex-col">
          <Navbar />

          <main className="flex-1">
            <Suspense fallback={<LoadingScreen />}>
              <AnimatePresence mode="wait">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/discover" element={<Discover />} />
                  <Route path="/wizard" element={<RecommendationWizard />} />
                  <Route path="/perfume/:id" element={<PerfumeDetails />} />
                  <Route path="/compare" element={<ComparePerfumes />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/india" element={<IndianAdvisor />} />

                  {/* Protected Routes */}
                  <Route path="/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />
                  <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                  <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

                  {/* Admin Routes */}
                  <Route path="/admin" element={<ProtectedRoute adminOnly><Admin /></ProtectedRoute>} />
                </Routes>
              </AnimatePresence>
            </Suspense>
          </main>

          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
