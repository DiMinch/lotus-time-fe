import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Login from './pages/Login'
import Register1 from './pages/Register1'
import Register2 from './pages/Register2'
import type React from 'react'
import AdminDashboard from './pages/AdminDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import StudentDashboard from './pages/StudentDashboard'

const App: React.FC = () => {
    return (
        <Router>
            <Routes>
                <Route path='/' element={<MainLayout>Trang Chủ</MainLayout>} />
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register1 />} />
                <Route path='/register/complete' element={<Register2 />} />
                <Route path='/admin-dashboard' element={<AdminDashboard>Admin Dashboard</AdminDashboard>} />
                <Route path='/teacher-dashboard' element={<TeacherDashboard>Teacher Dashboard</TeacherDashboard>} />
                <Route path='/student-dashboard' element={<StudentDashboard>Student Dashboard</StudentDashboard>} />
                {/* Add more routes as needed */}
            </Routes>
        </Router>
    )
}

export default App
