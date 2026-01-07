import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { realAuth } from '../services/realAuth';
import { BookOpen, Code, Database, Smartphone, Cloud, BarChart3, Star, CheckCircle, Lock, ArrowRight, Trophy, Users, Clock, Target, Award, Zap, Play, Calendar, TestTube } from 'lucide-react';
import AllPrograms from './AllPrograms';

const CourseSelection = () => {
  const [showAllPrograms, setShowAllPrograms] = useState(false);
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Course Available",
      message: "Advanced React Development course is now available. Enroll now to get early access and special pricing.",
      time: "2 minutes ago",
      read: false,
      type: "course"
    },
    {
      id: 2,
      title: "Assignment Due Soon",
      message: "Your JavaScript fundamentals assignment is due in 2 days. Make sure to submit before the deadline.",
      time: "1 hour ago",
      read: false,
      type: "assignment"
    },
    {
      id: 3,
      title: "Certificate Ready",
      message: "Congratulations! Your Web Development certificate is ready for download. Click here to access it.",
      time: "3 hours ago",
      read: false,
      type: "certificate"
    }
  ]);
  const dropdownRef = useRef(null);
  const notificationRef = useRef(null);

  const careerGoals = [
    { id: 'web-dev', icon: '💻', title: 'Web Development' },
    { id: 'app-dev', icon: '📱', title: 'App Development' },
    { id: 'data-science', icon: '🧠', title: 'Data Science' },
    { id: 'ai', icon: '🤖', title: 'Artificial Intelligence' },
    { id: 'ui-ux', icon: '🎨', title: 'UI / UX Design' },
    { id: 'cyber-security', icon: '🔐', title: 'Cyber Security' },
    { id: 'cloud', icon: '☁️', title: 'Cloud Computing' },
    { id: 'data-analytics', icon: '📊', title: 'Data Analytics' },
    { id: 'testing', icon: '⚙️', title: 'Software Testing' },
    { id: 'devops', icon: '🧪', title: 'DevOps Engineering' },
    { id: 'marketing', icon: '📈', title: 'Digital Marketing' },
    { id: 'business', icon: '🧾', title: 'Business Analytics' }
  ];

  const toggleGoal = (goalId) => {
    setSelectedGoals(prev => 
      prev.includes(goalId) 
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = realAuth.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
  }, [navigate]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowProfileDropdown(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
  };

  const openNotificationPopup = (notification) => {
    setSelectedNotification(notification);
    markAsRead(notification.id);
  };

  if (showAllPrograms) {
    return <AllPrograms />;
  }

  const courses = [
    {
      id: 'frontend',
      title: 'Web Development',
      icon: Code,
      description: 'React, JavaScript, TypeScript - High demand at Google, Meta, Netflix',
      weeks: 24,
      tests: 24,
      skills: ['React', 'JavaScript', 'TypeScript', 'HTML/CSS'],
      color: 'from-blue-500 to-purple-600',
      students: '2.5k+',
      rating: 4.8,
      popular: true
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: Database,
      description: 'Node.js, Python, APIs - Top skill at Amazon, Microsoft, Stripe',
      weeks: 16,
      tests: 16,
      skills: ['Node.js', 'Python', 'MongoDB', 'REST APIs'],
      color: 'from-green-500 to-teal-600',
      students: '1.8k+',
      rating: 4.7
    },
    {
      id: 'fullstack',
      title: 'Full Stack Development',
      icon: BookOpen,
      description: 'Complete web development - Most hired at startups & MNCs',
      weeks: 16,
      tests: 16,
      skills: ['MERN Stack', 'DevOps', 'Testing', 'Deployment'],
      color: 'from-orange-500 to-red-600',
      students: '3.2k+',
      rating: 4.9,
      trending: true
    },
    {
      id: 'datascience',
      title: 'Data Science & AI',
      icon: BarChart3,
      description: 'Machine Learning, AI - Highest paying at Google, Tesla, OpenAI',
      weeks: 16,
      tests: 16,
      skills: ['Python', 'TensorFlow', 'ML', 'Data Analysis'],
      color: 'from-purple-500 to-pink-600',
      students: '1.5k+',
      rating: 4.6
    },
    {
      id: 'mobile',
      title: 'Mobile App Development',
      icon: Smartphone,
      description: 'React Native, Flutter - High demand at Uber, Swiggy, PhonePe',
      weeks: 16,
      tests: 16,
      skills: ['React Native', 'Flutter', 'iOS', 'Android'],
      color: 'from-indigo-500 to-blue-600',
      students: '1.2k+',
      rating: 4.5
    },
    {
      id: 'devops',
      title: 'DevOps & Cloud',
      icon: Cloud,
      description: 'AWS, Docker, Kubernetes - Critical at all major tech companies',
      weeks: 16,
      tests: 16,
      skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
      color: 'from-gray-600 to-gray-800',
      students: '900+',
      rating: 4.4
    }
  ];

  const handleCourseSelect = (courseId) => {
    navigate(`/student/course-details/${courseId}`);
  };

  const handleUpgrade = () => {
    navigate('/student/program-selection');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Colorful Navbar */}
      <nav className="bg-white text-gray-900 shadow-sm fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-[#813588]">
                🎓 Internzo
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative" ref={notificationRef}>
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group"
                >
                  <svg className="w-5 h-5 text-gray-600 group-hover:text-[#813588]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                  </svg>
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-bold">{unreadCount}</span>
                    </span>
                  )}
                </button>
                
                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-80 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-3 z-50 animate-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 border-b border-gray-100/50">
                      <h3 className="text-lg font-bold text-gray-900">Notifications</h3>
                      <p className="text-xs text-gray-500">{unreadCount} unread messages</p>
                    </div>
                    
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div 
                          key={notification.id}
                          onClick={() => openNotificationPopup(notification)}
                          className={`px-4 py-3 hover:bg-gray-50/80 cursor-pointer transition-all duration-200 border-l-4 ${
                            notification.read ? 'border-transparent' : 'border-[#FF8A3D]'
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              notification.read ? 'bg-gray-300' : 'bg-[#FF8A3D]'
                            }`}></div>
                            <div className="flex-1">
                              <h4 className={`text-sm font-semibold ${
                                notification.read ? 'text-gray-600' : 'text-gray-900'
                              }`}>{notification.title}</h4>
                              <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                                {notification.message.substring(0, 80)}...
                              </p>
                              <p className="text-xs text-gray-400 mt-2">{notification.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="px-4 py-2 border-t border-gray-100/50">
                      <button className="text-xs text-[#813588] hover:text-[#FF8A3D] font-medium">
                        Mark all as read
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Profile */}
              <div className="relative" ref={dropdownRef}>
                <div 
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                  className="w-10 h-10 bg-gradient-to-br from-[#FF8A3D] to-[#FF6A3D] rounded-xl flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform"
                >
                  <span className="text-sm font-bold text-white">{user?.name?.charAt(0) || 'U'}</span>
                </div>
                
                {/* Dropdown Menu */}
                {showProfileDropdown && (
                  <div className="absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-2 z-50 animate-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 bg-gradient-to-r from-[#813588]/10 to-[#FF8A3D]/10 rounded-t-2xl border-b border-gray-100/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#813588] to-[#FF8A3D] rounded-xl flex items-center justify-center shadow-lg">
                          <span className="text-sm font-bold text-white">{user?.name?.charAt(0) || 'U'}</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{user?.name || 'User Name'}</p>
                          <p className="text-xs text-gray-600">{user?.email || 'user@email.com'}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="py-1">
                      <a href="#" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-[#813588]/10 hover:to-[#FF8A3D]/10 transition-all duration-200 group">
                        <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                        </div>
                        <span className="font-medium">Profile</span>
                      </a>
                      
                      <a href="#" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-[#813588]/10 hover:to-[#FF8A3D]/10 transition-all duration-200 group">
                        <div className="w-7 h-7 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <span className="font-medium">My Courses</span>
                      </a>
                      
                      <a href="#" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-[#813588]/10 hover:to-[#FF8A3D]/10 transition-all duration-200 group">
                        <div className="w-7 h-7 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                          </svg>
                        </div>
                        <span className="font-medium">Certificates</span>
                      </a>
                      
                      <a href="#" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-[#813588]/10 hover:to-[#FF8A3D]/10 transition-all duration-200 group">
                        <div className="w-7 h-7 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                          <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6-4a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <span className="font-medium">Goals</span>
                      </a>
                      
                      <div className="border-t border-gray-100/50 mt-1 pt-1">
                        <a href="#" className="flex items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50/80 transition-all duration-200 group rounded-lg mx-1">
                          <div className="w-7 h-7 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                          </div>
                          <span className="font-medium">Sign Out</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Notification Popup Modal */}
      {selectedNotification && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    selectedNotification.type === 'course' ? 'bg-blue-500' :
                    selectedNotification.type === 'assignment' ? 'bg-orange-500' :
                    'bg-green-500'
                  }`}></div>
                  <h3 className="text-lg font-bold text-gray-900">{selectedNotification.title}</h3>
                </div>
                <button 
                  onClick={() => setSelectedNotification(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-4">
                {selectedNotification.message}
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{selectedNotification.time}</span>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setSelectedNotification(null)}
                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    Close
                  </button>
                  <button className="px-4 py-2 bg-[#813588] text-white text-sm rounded-lg hover:bg-[#813588]/90 transition-colors">
                    Take Action
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#813588] via-[#813588] to-[#813588] text-white py-24 relative overflow-hidden">
        {/* Background Images */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&h=1080&fit=crop&crop=center" 
            alt="Study Background" 
            className="absolute inset-0 w-full h-full object-cover opacity-15"
          />
          <img 
            src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop&crop=center" 
            alt="Study Materials" 
            className="absolute top-10 right-10 w-64 h-48 object-cover rounded-lg opacity-20"
          />
          <img 
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop&crop=center" 
            alt="Technology Learning" 
            className="absolute bottom-20 left-10 w-48 h-32 object-cover rounded-lg opacity-20"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-8">
            {/* Main Content */}
            <div className="space-y-4">
              <h1 className="text-5xl font-bold">
                Professional Learning Platform
              </h1>
              <p className="text-xl text-purple-100 max-w-2xl mx-auto">
                Industry-standard courses designed for career advancement
              </p>
            </div>
            
            {/* Company Trust Indicators */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-4xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-2xl font-bold text-[#FF8A3D]">2,500+</div>
                  <div className="text-sm text-purple-200">Active Learners</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#FF8A3D]">6</div>
                  <div className="text-sm text-purple-200">Career Programs</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#FF8A3D]">95%</div>
                  <div className="text-sm text-purple-200">Success Rate</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#FF8A3D]">24/7</div>
                  <div className="text-sm text-purple-200">Support</div>
                </div>
              </div>
            </div>
            
            {/* Simple CTA */}
            <div>
              <button 
                onClick={() => document.getElementById('courses-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#FF8A3D] text-white px-12 py-4 rounded-lg font-semibold text-lg hover:bg-[#FF6A3D] transition-colors shadow-lg"
              >
                View Programs
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom Wave Shape */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path fill="white" d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
      </div>

      {/* Internzo Advantage Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Get the Internzo Advantage
            </h2>
          </div>
          
          {/* Feature Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Feature Block 1 - Conceptual Clarity */}
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-80 h-80 mx-auto rounded-full flex items-center justify-center relative overflow-hidden">
                  {/* Background Image */}
                  <img 
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=400&fit=crop&crop=center" 
                    alt="Student Learning" 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-purple-500 bg-opacity-20"></div>
                  
                  {/* Floating UI Cards */}
                  <div className="absolute top-16 left-12 bg-white p-3 rounded-lg shadow-md text-sm transform rotate-6">
                    <div className="text-gray-600">Progress</div>
                    <div className="font-semibold text-purple-600">Week 6 / 16</div>
                  </div>
                  
                  <div className="absolute top-20 right-16 bg-white p-3 rounded-lg shadow-md text-sm transform -rotate-12">
                    <div className="text-gray-600 mb-1">Skills</div>
                    <div className="flex space-x-1">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">React</span>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">JS</span>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-20 left-20 bg-white p-3 rounded-lg shadow-md text-sm transform rotate-3">
                    <div className="text-gray-600">Weekly Test</div>
                    <div className="font-semibold text-green-600">Passed</div>
                  </div>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Conceptual Clarity Through Practice
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Learn core concepts through structured modules, real-world examples, and weekly assessments that reinforce understanding, not memorisation.
              </p>
            </div>
            
            {/* Feature Block 2 - Personalised Learning */}
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-80 h-80 mx-auto rounded-full flex items-center justify-center relative overflow-hidden">
                  {/* Background Image */}
                  <img 
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=400&fit=crop&crop=center" 
                    alt="Learning Path" 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-blue-500 bg-opacity-20"></div>
                  
                  {/* Mock Interface Elements */}
                  <div className="absolute top-12 left-16 bg-white p-3 rounded-lg shadow-md text-sm transform -rotate-6">
                    <div className="text-gray-600">Learning Path</div>
                    <div className="w-16 h-2 bg-blue-200 rounded mt-1">
                      <div className="w-10 h-2 bg-blue-500 rounded"></div>
                    </div>
                  </div>
                  
                  <div className="absolute top-16 right-12 bg-white p-3 rounded-lg shadow-md text-sm transform rotate-12">
                    <div className="text-gray-600">Roadmap</div>
                    <div className="flex space-x-1 mt-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
                      <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-16 left-12 bg-white p-3 rounded-lg shadow-md text-sm transform rotate-6">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">👨🏫</span>
                      <span className="font-semibold text-blue-600">Mentor</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Personalised Learning Path
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Every student follows a performance-based learning journey, adapting weekly based on exam results and progress.
              </p>
            </div>
            
            {/* Feature Block 3 - Outcome-Driven */}
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-80 h-80 mx-auto rounded-full flex items-center justify-center relative overflow-hidden">
                  {/* Background Image */}
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=center" 
                    alt="Achievement" 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-pink-500 bg-opacity-20"></div>
                  
                  {/* Performance Elements */}
                  <div className="absolute top-14 left-14 bg-white p-3 rounded-lg shadow-md text-sm transform -rotate-3">
                    <div className="text-gray-600">Performance</div>
                    <div className="font-semibold text-green-600">85%</div>
                  </div>
                  
                  <div className="absolute top-12 right-16 bg-white p-3 rounded-lg shadow-md text-sm transform rotate-6">
                    <div className="text-gray-600">Final Exam</div>
                    <div className="font-semibold text-green-600">Passed - 82%</div>
                  </div>
                  
                  <div className="absolute bottom-16 left-16 bg-white p-3 rounded-lg shadow-md text-sm transform rotate-12">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">📄</span>
                      <span className="font-semibold text-pink-600">Certificate</span>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-20 right-12 bg-white p-3 rounded-lg shadow-md text-sm transform -rotate-6">
                    <div className="text-gray-600">Students</div>
                    <div className="flex -space-x-1 mt-1">
                      <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
                      <div className="w-4 h-4 bg-green-400 rounded-full"></div>
                      <div className="w-4 h-4 bg-purple-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Outcome-Driven Certification
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Certificates are awarded only after clearing all weekly exams and the final completion test, ensuring real skill validation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Set Career Goals Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1F2937] mb-4">
              Set Career Goals
            </h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Choose the skill paths you want to master and build your future career
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto mb-8">
            {careerGoals.map((goal) => (
              <div
                key={goal.id}
                onClick={() => toggleGoal(goal.id)}
                className={`
                  bg-[#F9F9F9] rounded-lg p-4 cursor-pointer transition-all duration-200
                  hover:shadow-md hover:scale-105
                  ${
                    selectedGoals.includes(goal.id)
                      ? 'border-2 border-[#813588] bg-[#813588]/5 shadow-lg'
                      : 'border border-gray-200 hover:border-[#813588]/30'
                  }
                `}
              >
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{goal.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-medium text-[#1F2937] text-sm">{goal.title}</h3>
                  </div>
                  {selectedGoals.includes(goal.id) && (
                    <CheckCircle className="w-5 h-5 text-[#813588]" />
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {selectedGoals.length > 0 && (
            <div className="text-center">
              <button className="bg-[#813588] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#813588]/90 transition-colors">
                Continue with {selectedGoals.length} Goal{selectedGoals.length > 1 ? 's' : ''}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Explore Learning Programs Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1F2937] mb-4">
              Explore Our Learning Programs
            </h2>
            <p className="text-[#6B7280] max-w-2xl mx-auto">
              Choose a structured learning path designed for internships and industry readiness
            </p>
          </div>
          
          {/* Horizontal Scrollable Cards */}
          <div className="relative">
            <div className="flex space-x-6 overflow-x-auto pb-4" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
              {courses.map((course, index) => {
                return (
                  <div key={course.id} className="flex-shrink-0 w-80 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 group">
                    <div className="relative">
                      {/* Course Images */}
                      {course.id === 'frontend' && (
                        <img 
                          src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop" 
                          alt="Web Development" 
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      )}
                      {course.id === 'backend' && (
                        <img 
                          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop" 
                          alt="Backend Development" 
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      )}
                      {course.id === 'fullstack' && (
                        <img 
                          src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop" 
                          alt="Full Stack Development" 
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      )}
                      {course.id === 'datascience' && (
                        <img 
                          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop" 
                          alt="Data Science" 
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      )}
                      {course.id === 'mobile' && (
                        <img 
                          src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop" 
                          alt="Mobile Development" 
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      )}
                      {course.id === 'devops' && (
                        <img 
                          src="https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400&h=250&fit=crop" 
                          alt="DevOps" 
                          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      )}
                      
                      <div className="absolute top-3 left-3">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          course.id === 'frontend' || course.id === 'mobile' ? 'bg-green-100 text-green-800' :
                          course.id === 'backend' || course.id === 'fullstack' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {course.id === 'frontend' || course.id === 'mobile' ? 'Beginner' :
                           course.id === 'backend' || course.id === 'fullstack' ? 'Intermediate' : 'Advanced'}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1">
                          <Star className="w-3 h-3 text-yellow-500 fill-current" />
                          <span className="text-xs font-medium">{course.rating}</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="mb-2">
                        <span className="text-xs text-[#813588] font-medium bg-[#813588]/10 px-2 py-1 rounded-full">
                          {course.id === 'frontend' || course.id === 'backend' || course.id === 'fullstack' ? 'Web Development' :
                           course.id === 'datascience' ? 'Data Science' :
                           course.id === 'mobile' ? 'Mobile Development' : 'DevOps'}
                        </span>
                      </div>

                      <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#813588] transition-colors">
                        {course.title}
                      </h3>

                      <p className="text-sm text-gray-600 mb-3">By {course.id === 'frontend' ? 'React Expert' :
                                                                    course.id === 'backend' ? 'Node.js Pro' :
                                                                    course.id === 'fullstack' ? 'Full Stack Master' :
                                                                    course.id === 'datascience' ? 'AI Specialist' :
                                                                    course.id === 'mobile' ? 'Mobile Expert' : 'Cloud Architect'}</p>

                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center space-x-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{course.id === 'frontend' ? '120' :
                                 course.id === 'backend' ? '95' :
                                 course.id === 'fullstack' ? '150' :
                                 course.id === 'datascience' ? '140' :
                                 course.id === 'mobile' ? '110' : '170'} lessons</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>{course.weeks} weeks</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>{course.students} students</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-green-600">
                          Free
                        </div>
                        <button 
                          onClick={() => handleCourseSelect(course.id)}
                          className="bg-gradient-to-r from-[#813588] to-[#FF8A3D] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105 flex items-center space-x-2 group"
                        >
                          <span className="text-sm font-medium">Enroll</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Navigation Arrows */}
            <button className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-gradient-to-r from-[#813588] to-[#813588] text-white p-2 rounded-full shadow-lg hover:shadow-[#813588]/30 transition-all">
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
            <button className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-gradient-to-r from-[#813588] to-[#813588] text-white p-2 rounded-full shadow-lg hover:shadow-[#813588]/30 transition-all">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          {/* Explore All Button */}
          <div className="text-center mt-12">
            <button 
              onClick={() => navigate('/student/programs')}
              className="bg-[#813588] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#813588]/90 transition-colors shadow-lg hover:scale-105 transform transition-all duration-200"
            >
              Explore All Programs
            </button>
          </div>
        </div>
      </div>

      {/* Free Learning Resources Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-[#1F2937] mb-6">
                  Free Learning Resources on the Internet
                </h2>
                <p className="text-lg text-[#6B7280] leading-relaxed">
                  Internzo provides high-quality, free learning resources designed to help students explore skills, gain clarity, and prepare for real-world careers. Whether you are a beginner or advancing your expertise, our platform supports flexible, practical learning.
                </p>
              </div>
              
              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">👨🏫</span>
                  </div>
                  <span className="font-medium text-[#1F2937]">Industry Expert Mentors</span>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">⏱️</span>
                  </div>
                  <span className="font-medium text-[#1F2937]">Flexible Learning Schedule</span>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🎥</span>
                  </div>
                  <span className="font-medium text-[#1F2937]">High-Quality Video Content</span>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🎯</span>
                  </div>
                  <span className="font-medium text-[#1F2937]">Skill-Focused Curriculum</span>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🚀</span>
                  </div>
                  <span className="font-medium text-[#1F2937]">Career-Oriented Growth</span>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🏆</span>
                  </div>
                  <span className="font-medium text-[#1F2937]">Internship Certification</span>
                </div>
              </div>
            </div>
            
            {/* Right Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-orange-50 to-purple-50 rounded-3xl p-8 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=600&fit=crop&crop=center" 
                  alt="Student Learning" 
                  className="w-full h-96 object-cover rounded-2xl shadow-lg"
                />
                
                {/* Floating decorative elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-[#813588] rounded-full opacity-60"></div>
                <div className="absolute bottom-8 left-6 w-2 h-2 bg-[#FF8A3D] rounded-full opacity-80"></div>
                <div className="absolute top-1/3 left-4 w-1 h-1 bg-[#813588] rounded-full opacity-40"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1F2937] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="text-2xl font-bold text-[#FF8A3D]">
                🎓 Internzo
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Empowering students with real skills and verified certifications for internship readiness.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">About Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">Courses</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">Internships</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">Contact</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Programs</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">Web Development</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">Data Science</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">Mobile Development</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">DevOps</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">Help Center</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">Terms of Service</a></li>
                <li><a href="#" className="text-gray-300 hover:text-[#FF8A3D] transition-colors text-sm">FAQ</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Internzo. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Made with ❤️ for the next generation of skilled professionals
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CourseSelection;