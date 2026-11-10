import { Navigate, Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import Test001 from './pages/Test001'
import Test002 from './pages/Test002'
import Test003 from './pages/Test003'
import './App.css'

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/test001" element={<Test001 />} />
          <Route path="/test002" element={<Test002 />} />
          <Route path="/test003" element={<Test003 />} />
          <Route path="*" element={<Navigate replace to="/" />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
