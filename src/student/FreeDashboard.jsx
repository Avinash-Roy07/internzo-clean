import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home, 
  Map, 
  CheckSquare, 
  Briefcase, 
  Award, 
  Users, 
  Star, 
  User, 
  Menu, 
  X, 
  Lock,
  ArrowRight,
  Play,
  Clock,
  CheckCircle
} from 'lucide-react';

const FreeDashboard = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  // Get current user data
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('internzo_current_user'));
    if (userData) {
      setCurrentUser(userData);
      // Check if user has selected a course
      if (!userData.selectedCourse) {
        navigate('/student/course-selection');
      }
    } else {
      // If no user data, redirect to login
      navigate('/login');
    }
  }, [navigate]);

  const navItems = [
    { name: 'Dashboard', icon: Home, active: true, locked: false },
    { name: 'Roadmap', icon: Map, active: false, locked: false },
    { name: 'Tasks', icon: CheckSquare, active: false, locked: false },
    { name: 'Projects', icon: Briefcase, active: false, locked: true },
    { name: 'Internships', icon: Users, active: false, locked: true },
    { name: 'Certificates', icon: Award, active: false, locked: true },
  ];

  const handleLockedFeature = (featureName) => {
    alert(`🔒 Upgrade to Pro to unlock ${featureName}!\n\nClick "Upgrade" to see our plans.`);
  };

  const handleLogout = () => {
    localStorage.removeItem('internzo_current_user');
    navigate('/login');
  };

  // Show loading if user data not loaded
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Extract user name (first name only)
  const userName = currentUser.profile?.name?.split(' ')[0] || currentUser.email?.split('@')[0] || 'Student';

  const skills = [
    { name: 'HTML', progress: 70, color: 'bg-orange-500' },
    { name: 'CSS', progress: 45, color: 'bg-blue-500' },
    { name: 'JavaScript', progress: 0, color: 'bg-yellow-500' },
  ];

  const roadmapWeeks = [
    { week: 1, title: 'HTML Basics', status: 'completed', unlocked: true },
    { week: 2, title: 'CSS Layouts', status: 'current', unlocked: true },
    { week: 3, title: 'JavaScript Basics', status: 'locked', unlocked: false },
    { week: 4, title: 'React Fundamentals', status: 'locked', unlocked: false },
  ];

  const tasks = [
    { id: 1, title: 'Create basic HTML page', status: 'approved', unlocked: true },
    { id: 2, title: 'CSS Flexbox task', status: 'pending', unlocked: true },
    { id: 3, title: 'JS DOM task', status: 'locked', unlocked: false },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-rapido-yellow px-4 py-2 rounded-full text-xl font-bold text-jet-black" style={{fontFamily: 'Poppins, sans-serif', letterSpacing: '-0.5px'}}>
                Internzo
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8 ml-12 mr-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    item.active 
                      ? 'bg-indigo-100 text-indigo-700 border-b-2 border-indigo-500' 
                      : item.locked 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'text-gray-600 hover:text-indigo-600 hover:bg-gray-50'
                  }`}
                  disabled={item.locked}
                  onClick={() => {
                    if (item.locked) {
                      handleLockedFeature(item.name);
                    } else {
                      if (item.name === 'Roadmap') navigate('/student/roadmap');
                      else if (item.name === 'Tasks') navigate('/student/tasks');
                    }
                  }}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.name}</span>
                  {item.locked && <Lock className="h-3 w-3" />}
                </button>
              ))}
              
              <button className="bg-rapido-yellow hover:bg-yellow-400 text-jet-black px-4 py-2 rounded-full font-semibold flex items-center space-x-2 transition-colors">
                <Star className="h-4 w-4" />
                <span>Upgrade</span>
              </button>
              
              <button 
                onClick={handleLogout}
                className="text-gray-600 hover:text-indigo-600"
                title="Logout"
              >
                <User className="h-6 w-6" />
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-indigo-600"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  className={`flex items-center space-x-3 w-full px-3 py-2 rounded-lg text-left ${
                    item.active 
                      ? 'bg-indigo-100 text-indigo-700' 
                      : item.locked 
                        ? 'text-gray-400' 
                        : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  disabled={item.locked}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.name}</span>
                  {item.locked && <Lock className="h-4 w-4" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-2" style={{fontFamily: 'Poppins, sans-serif'}}>
                  👋 Hi {userName}!
                </h1>
                <p className="text-indigo-100 mb-4">
                  Plan: <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">{currentUser.profile?.plan || 'Free'}</span>
                  Status: <span className="text-green-300 font-medium">Active</span>
                </p>
              </div>
              <button 
                onClick={() => navigate('/student/program-selection')}
                className="bg-rapido-yellow hover:bg-yellow-400 text-jet-black px-6 py-3 rounded-full font-semibold flex items-center space-x-2 transition-colors"
              >
                <Star className="h-4 w-4" />
                <span>Upgrade to Pro</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Progress Overview */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6" style={{fontFamily: 'Poppins, sans-serif'}}>
                📊 Skill Progress
              </h2>
              <div className="space-y-4">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm font-semibold text-gray-600">{skill.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`${skill.color} h-3 rounded-full transition-all duration-500`}
                        style={{ width: `${skill.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Roadmap */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6" style={{fontFamily: 'Poppins, sans-serif'}}>
                🗺️ Frontend Developer Roadmap
              </h2>
              <div className="space-y-4">
                {roadmapWeeks.map((week) => (
                  <div 
                    key={week.week}
                    className={`flex items-center space-x-4 p-4 rounded-xl border-2 transition-all ${
                      week.status === 'completed' 
                        ? 'border-green-200 bg-green-50' 
                        : week.status === 'current'
                          ? 'border-indigo-200 bg-indigo-50'
                          : 'border-gray-200 bg-gray-50 opacity-60'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      week.status === 'completed' 
                        ? 'bg-green-500 text-white' 
                        : week.status === 'current'
                          ? 'bg-indigo-500 text-white'
                          : 'bg-gray-300 text-gray-600'
                    }`}>
                      {week.status === 'completed' ? <CheckCircle className="h-5 w-5" /> : week.week}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">Week {week.week}: {week.title}</h3>
                      <p className="text-sm text-gray-600">
                        {week.status === 'completed' && '✅ Completed'}
                        {week.status === 'current' && '⏳ In Progress'}
                        {week.status === 'locked' && '🔒 Upgrade to unlock'}
                      </p>
                    </div>
                    {!week.unlocked && <Lock className="h-5 w-5 text-gray-400" />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Tasks */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6" style={{fontFamily: 'Poppins, sans-serif'}}>
                📝 Your Tasks
              </h2>
              <div className="space-y-3">
                {tasks.map((task) => (
                  <div 
                    key={task.id}
                    className={`p-4 rounded-xl border-2 ${
                      task.status === 'approved' 
                        ? 'border-green-200 bg-green-50' 
                        : task.status === 'pending'
                          ? 'border-yellow-200 bg-yellow-50'
                          : 'border-gray-200 bg-gray-50 opacity-60'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-medium ${
                        task.status === 'approved' ? 'text-green-800' :
                        task.status === 'pending' ? 'text-yellow-800' : 'text-gray-600'
                      }`}>
                        {task.title}
                      </span>
                      {task.status === 'approved' && <CheckCircle className="h-5 w-5 text-green-500" />}
                      {task.status === 'pending' && <Clock className="h-5 w-5 text-yellow-500" />}
                      {task.status === 'locked' && <Lock className="h-5 w-5 text-gray-400" />}
                    </div>
                    <p className="text-sm mt-1">
                      {task.status === 'approved' && <span className="text-green-600">✔ Approved</span>}
                      {task.status === 'pending' && <span className="text-yellow-600">⏳ Pending Review</span>}
                      {task.status === 'locked' && <span className="text-gray-500">🔒 Pro Feature</span>}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Locked Sections */}
            <div className="space-y-4">
              {/* Projects */}
              <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-2xl p-6 border-2 border-dashed border-purple-300">
                <div className="text-center">
                  <Briefcase className="h-12 w-12 text-purple-500 mx-auto mb-3" />
                  <h3 className="font-bold text-purple-800 mb-2">Projects</h3>
                  <p className="text-purple-600 text-sm mb-4">🔒 Real-world projects available in Pro</p>
                  <button 
                    onClick={() => navigate('/student/program-selection')}
                    className="bg-rapido-yellow hover:bg-yellow-400 text-jet-black px-4 py-2 rounded-full font-semibold text-sm transition-colors"
                  >
                    Upgrade Now
                  </button>
                </div>
              </div>

              {/* Internships */}
              <div className="bg-gradient-to-r from-indigo-100 to-blue-100 rounded-2xl p-6 border-2 border-dashed border-indigo-300">
                <div className="text-center">
                  <Users className="h-12 w-12 text-indigo-500 mx-auto mb-3" />
                  <h3 className="font-bold text-indigo-800 mb-2">Internships</h3>
                  <p className="text-indigo-600 text-sm mb-4">🔒 Internships are for Premium users</p>
                  <button 
                    onClick={() => navigate('/student/program-selection')}
                    className="bg-rapido-yellow hover:bg-yellow-400 text-jet-black px-4 py-2 rounded-full font-semibold text-sm transition-colors"
                  >
                    Upgrade to Premium
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreeDashboard;