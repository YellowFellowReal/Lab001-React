import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'
import { ProtectedRoute } from './auth/ProtectedRoute'
import Sidebar from './components/Sidebar'
import Login from './pages/Login'
import Overview from './pages/Overview'
import Test001 from './pages/Test001'
import Test002 from './pages/Test002'
import Test003 from './pages/Test003'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <div className="app-layout">
        <Sidebar />

        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/"
              element={<ProtectedRoute><Overview /></ProtectedRoute>}
            />
            <Route
              path="/test001"
              element={<ProtectedRoute><Test001 /></ProtectedRoute>}
            />
            <Route
              path="/test002"
              element={<ProtectedRoute><Test002 /></ProtectedRoute>}
            />
            <Route
              path="/test003"
              element={<ProtectedRoute><Test003 /></ProtectedRoute>}
            />
            <Route path="*" element={<Navigate replace to="/" />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}

export default App
