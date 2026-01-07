import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/useAuth';
import ProtectedRoute from './app/ProtectedRoute';

// Auth Components
import Login from './auth/Login';
import Register from './auth/Register';

// Student Components
import StudentDashboard from './student/Dashboard';
import FreeDashboard from './student/FreeDashboard';
import CourseSelection from './student/CourseSelection';
import AllPrograms from './student/AllPrograms';
import CourseDetails from './student/CourseDetails';
import CourseDashboard from './student/CourseDashboard';
import Certificate from './student/Certificate';
import Roadmap from './student/Roadmap';
import Tasks from './student/Tasks';
import ProgramSelection from './student/ProgramSelection';
import PaymentPage from './student/PaymentPage';
import UpgradePlan from './student/UpgradePlan';

// Company Components
import CompanyDashboard from './company/Dashboard';

// Admin Components
import AdminDashboard from './admin/Dashboard';

// Styles
import './styles/globals.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Student Routes - No Auth Required */}
            <Route path="/student" element={<FreeDashboard />} />
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/course-selection" element={<CourseSelection />} />
            <Route path="/student/programs" element={<AllPrograms />} />
            <Route path="/student/course-details/:courseId" element={<CourseDetails />} />
            <Route path="/student/course-dashboard" element={<CourseDashboard />} />
            <Route path="/student/certificate" element={<Certificate />} />
            <Route path="/student/roadmap" element={<Roadmap />} />
            <Route path="/student/tasks" element={<Tasks />} />
            <Route path="/student/program-selection" element={<ProgramSelection />} />
            <Route path="/student/payment" element={<PaymentPage />} />
            <Route path="/student/upgrade" element={<UpgradePlan />} />
            
            {/* Company Routes - No Auth Required */}
            <Route path="/company" element={<CompanyDashboard />} />
            
            {/* Admin Routes - No Auth Required */}
            <Route path="/admin" element={<AdminDashboard />} />
            
            {/* Default Route */}
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;