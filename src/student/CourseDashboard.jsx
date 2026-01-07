import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronRight, CheckCircle, Lock, FileText, Star, User, ChevronLeft, ChevronRight as ChevronRightIcon, ArrowLeft } from 'lucide-react';
import { realAuth } from '../services/realAuth';

const CourseDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [expandedWeeks, setExpandedWeeks] = useState({ 1: true });
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New course 'Advanced React Patterns' is now available!", type: "info", read: false, time: "2 hours ago" },
    { id: 2, message: "Your Python certification is ready for download", type: "success", read: false, time: "1 day ago" },
    { id: 3, message: "Special discount: 30% off on all Data Science courses", type: "offer", read: true, time: "3 days ago" }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const notificationRef = useRef(null);
  const profileRef = useRef(null);
  const [currentVideo, setCurrentVideo] = useState({
    week: 1,
    day: 1,
    title: "Introduction to Web Development",
    videoId: "tVzUXW6siu0"
  });
  const [completedVideos, setCompletedVideos] = useState(new Set([
    '1-1', '1-2', '1-3', '1-4', '1-5', '1-6',
    '2-1', '2-2', '2-3', '2-4', '2-5', '2-6',
    '3-1', '3-2', '3-3', '3-4', '3-5', '3-6',
    '4-1', '4-2', '4-3', '4-4', '4-5', '4-6',
    '5-1', '5-2', '5-3', '5-4', '5-5', '5-6',
    '6-1', '6-2', '6-3', '6-4', '6-5', '6-6',
    '7-1', '7-2', '7-3', '7-4', '7-5', '7-6',
    '8-1', '8-2', '8-3', '8-4', '8-5', '8-6',
    '9-1', '9-2', '9-3', '9-4', '9-5', '9-6',
    '10-1', '10-2', '10-3', '10-4', '10-5', '10-6',
    '11-1', '11-2', '11-3', '11-4', '11-5', '11-6',
    '12-1', '12-2', '12-3', '12-4', '12-5', '12-6',
    '13-1', '13-2', '13-3', '13-4', '13-5', '13-6',
    '14-1', '14-2', '14-3', '14-4', '14-5', '14-6',
    '15-1', '15-2', '15-3', '15-4', '15-5', '15-6',
    '16-1', '16-2', '16-3', '16-4', '16-5', '16-6',
    '17-1', '17-2', '17-3', '17-4', '17-5', '17-6',
    '18-1', '18-2', '18-3', '18-4', '18-5', '18-6',
    '19-1', '19-2', '19-3', '19-4', '19-5', '19-6',
    '20-1', '20-2', '20-3', '20-4', '20-5', '20-6',
    '21-1', '21-2', '21-3', '21-4', '21-5', '21-6',
    '22-1', '22-2', '22-3', '22-4', '22-5', '22-6',
    '23-1', '23-2', '23-3', '23-4', '23-5', '23-6',
    '24-1'
  ]));
  const [showNotes, setShowNotes] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showExam, setShowExam] = useState(false);
  const [examAttempts, setExamAttempts] = useState(0);
  const [examPassed, setExamPassed] = useState(false);
  const [examTimer, setExamTimer] = useState(3600);
  const [examAnswers, setExamAnswers] = useState({});
  const [currentExamQuestion, setCurrentExamQuestion] = useState(0);
  const [examQuestions, setExamQuestions] = useState([]);
  const [showPdfViewer, setShowPdfViewer] = useState(false);
  const [currentPdf, setCurrentPdf] = useState(null);
  const [resourcesViewed, setResourcesViewed] = useState(new Set());

  useEffect(() => {
    const currentUser = realAuth.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
    
    const course = localStorage.getItem('selectedCourse');
    if (course) {
      setSelectedCourse(JSON.parse(course));
    } else {
      navigate('/student/courses');
    }
  }, [navigate]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
  };

  const openNotification = (notification) => {
    setSelectedNotification(notification);
    markAsRead(notification.id);
  };

  const toggleWeek = (weekNum) => {
    setExpandedWeeks(prev => ({
      ...prev,
      [weekNum]: !prev[weekNum]
    }));
  };

  const selectVideo = (week, day) => {
    if (user?.plan === 'free' && week > 1) return;
    
    if (week > 1) {
      const prevWeekCompleted = Array.from({length: 6}, (_, i) => `${week-1}-${i+1}`)
        .every(key => completedVideos.has(key));
      if (!prevWeekCompleted) return;
    }
    
    const getVideoId = (week, day) => {
      if (week === 1 && day === 1) return "tVzUXW6siu0";
      if (week === 1 && day === 2) return "kJEsTjH5mVg";
      if (week === 1 && day === 3) return "BGeDBfCIqas";
      if (week === 1 && day === 4) return "nXba2-mgn1k";
      if (week === 1 && day === 5) return "1BsVhumGlNc";
      if (week === 1 && day === 6) return "CyRlWlaJnTY";
      if (week === 2 && day === 1) return "tLBlhp0SA_0";
      if (week === 2 && day === 2) return "vnnlUCLfn6I";
      if (week === 2 && day === 3) return "vlAWzsGd-Yk";
      if (week === 2 && day === 4) return "XZwBNDGuWGU";
      if (week === 2 && day === 5) return "fhoDRB53DwY";
      if (week === 2 && day === 6) return "5xFRg_TzlAg";
      if (week === 3 && day === 1) return "cvsbHZcDx8w";
      if (week === 3 && day === 2) return "1dkfuga2_Ps";
      if (week === 3 && day === 3) return "-XwZpYIyCEA";
      if (week === 3 && day === 4) return "anGMeDGvZhw";
      if (week === 3 && day === 5) return "1cEG1T8beO4";
      if (week === 3 && day === 6) return "Xrxd6cEajhM";
      if (week === 4 && day === 1) return "aFicd4-YTfo";
      if (week === 4 && day === 2) return "4aBolpJoutw";
      if (week === 4 && day === 3) return "uTcpbPMZlFE";
      if (week === 4 && day === 4) return "nkaAJYfRDVk";
      if (week === 4 && day === 5) return "hRHV5cjEB1w";
      if (week === 4 && day === 6) return "BZJcNU648Tc";
      if (week === 5 && day === 1) return "ZIofkptpXO8";
      if (week === 5 && day === 2) return "ntlawluDB-c";
      if (week === 5 && day === 3) return "g1HJ65p5YdI";
      if (week === 5 && day === 4) return "cOw6tgH6P20";
      if (week === 5 && day === 5) return "nm3HrrUuz50";
      if (week === 5 && day === 6) return "ovRU9xHfly4";
      if (week === 6 && day === 1) return "eHye3PxH4jU";
      if (week === 6 && day === 2) return "2PWgbyL3ex8";
      if (week === 6 && day === 3) return "-WN74rN9OPI";
      if (week === 6 && day === 4) return "6_UoTF7njLM";
      if (week === 6 && day === 5) return "L8NfSewTfxY";
      if (week === 6 && day === 6) return "n1T6Ve00j24";
      if (week === 7 && day === 1) return "8Hk4MmO9ZeQ";
      if (week === 7 && day === 2) return "DWk2mndNTHY";
      if (week === 7 && day === 3) return "7AgEjgUtho4";
      if (week === 7 && day === 4) return "-uVJlSHueYQ";
      if (week === 7 && day === 5) return "A5fK2Y8-if8";
      if (week === 7 && day === 6) return "GGlzzLTLzxs";
      if (week === 8 && day === 1) return "SC7GCk1OiVo";
      if (week === 8 && day === 2) return "zJaiTrw-hu8";
      if (week === 8 && day === 3) return "pHI4PBFM0wY";
      if (week === 8 && day === 4) return "cDLVIoXW-OQ";
      if (week === 8 && day === 5) return "yktqxOHOeR4";
      if (week === 8 && day === 6) return "PIC0Ps_Ci-s";
      if (week === 9 && day === 1) return "ognrhoi0C-w";
      if (week === 9 && day === 2) return "tSzDHVWG1hI";
      if (week === 9 && day === 3) return "chYx6vVzWVw";
      if (week === 9 && day === 4) return "mpJb9GNxdYI";
      if (week === 9 && day === 5) return "ovKVqo-L2EM";
      if (week === 9 && day === 6) return "NrhP53Divco";
      if (week === 10 && day === 1) return "HGCDMJXS1cc";
      if (week === 10 && day === 2) return "1R4NGtsj7hw";
      if (week === 10 && day === 3) return "y32sWmu-RI4";
      if (week === 10 && day === 4) return "Jtc3j4ZNZEQ";
      if (week === 10 && day === 5) return "OrWmrQ2wrKU";
      if (week === 10 && day === 6) return "uJbYqm7W_mA";
      if (week === 11 && day === 1) return "nQAUGxt2qoU";
      if (week === 11 && day === 2) return "FkEbEfHQAZw";
      if (week === 11 && day === 3) return "IFZZAaiatcQ";
      return "dQw4w9WgXcQ";
    };
    
    setCurrentVideo({
      week,
      day,
      title: `Day ${day} - ${getVideoTitle(week, day)}`,
      videoId: getVideoId(week, day)
    });
  };

  const markAsComplete = () => {
    const videoKey = `${currentVideo.week}-${currentVideo.day}`;
    setCompletedVideos(prev => new Set([...prev, videoKey]));
  };

  const getVideoTitle = (week, day) => {
    const titles = {
      1: ["Introduction to Web Development", "Video Topic Day 2", "Video Topic Day 3", "Video Topic Day 4", "Video Topic Day 5", "Video Topic Day 6"],
      2: ["Video Topic Week 2 Day 1", "Video Topic Week 2 Day 2", "Video Topic Week 2 Day 3", "Video Topic Week 2 Day 4", "Video Topic Week 2 Day 5", "Video Topic Week 2 Day 6"],
      3: ["Video Topic Week 3 Day 1", "Video Topic Week 3 Day 2", "Video Topic Week 3 Day 3", "Video Topic Week 3 Day 4", "Video Topic Week 3 Day 5", "Video Topic Week 3 Day 6"],
      4: ["Video Topic Week 4 Day 1", "Video Topic Week 4 Day 2", "Video Topic Week 4 Day 3", "Video Topic Week 4 Day 4", "Video Topic Week 4 Day 5", "Video Topic Week 4 Day 6"],
      5: ["Video Topic Week 5 Day 1", "Video Topic Week 5 Day 2", "Video Topic Week 5 Day 3", "Video Topic Week 5 Day 4", "Video Topic Week 5 Day 5", "Video Topic Week 5 Day 6"],
      6: ["Video Topic Week 6 Day 1", "Video Topic Week 6 Day 2", "Video Topic Week 6 Day 3", "Video Topic Week 6 Day 4", "Video Topic Week 6 Day 5", "Video Topic Week 6 Day 6"],
      7: ["Video Topic Week 7 Day 1", "Video Topic Week 7 Day 2", "Video Topic Week 7 Day 3", "Video Topic Week 7 Day 4", "Video Topic Week 7 Day 5", "Video Topic Week 7 Day 6"],
      8: ["Video Topic Week 8 Day 1", "Video Topic Week 8 Day 2", "Video Topic Week 8 Day 3", "Video Topic Week 8 Day 4", "Video Topic Week 8 Day 5", "Video Topic Week 8 Day 6"],
      9: ["Video Topic Week 9 Day 1", "Video Topic Week 9 Day 2", "Video Topic Week 9 Day 3", "Video Topic Week 9 Day 4", "Video Topic Week 9 Day 5", "Video Topic Week 9 Day 6"],
      10: ["Video Topic Week 10 Day 1", "Video Topic Week 10 Day 2", "Video Topic Week 10 Day 3", "Video Topic Week 10 Day 4", "Video Topic Week 10 Day 5", "Video Topic Week 10 Day 6"],
      11: ["Video Topic Week 11 Day 1", "Video Topic Week 11 Day 2", "Video Topic Week 11 Day 3", "Video Topic Week 11 Day 4", "Video Topic Week 11 Day 5", "Video Topic Week 11 Day 6"]
    };
    return titles[week]?.[day-1] || `Week ${week} Day ${day}`;
  };

  const isVideoAccessible = (week, day) => {
    if (user?.plan === 'free' && week > 1) return false;
    if (week === 1) return true;
    
    const prevWeekCompleted = Array.from({length: 6}, (_, i) => `${week-1}-${i+1}`)
      .every(key => completedVideos.has(key));
    
    return prevWeekCompleted;
  };

  const isVideoCompleted = (week, day) => {
    return completedVideos.has(`${week}-${day}`);
  };

  const getLectureResources = (week, day) => {
    return {
      slides: {
        available: true,
        title: `Week ${week} Day ${day} - Slides`,
        url: `/slides/week${week}_day${day}.pdf`
      },
      docs: [
        {
          title: "MDN Web Docs - HTML",
          url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
          source: "MDN"
        },
        {
          title: "React Official Documentation",
          url: "https://react.dev/",
          source: "React.dev"
        },
        {
          title: "JavaScript Cheat Sheet",
          url: "https://javascript.info/",
          source: "JavaScript.info"
        }
      ],
      external: [
        {
          title: "CodePen Playground",
          url: "https://codepen.io/",
          description: "Practice HTML/CSS/JS"
        },
        {
          title: "GitHub Repository",
          url: "https://github.com/",
          description: "Course code examples"
        }
      ]
    };
  };

  const openPdf = (pdfData) => {
    setCurrentPdf(pdfData);
    setShowPdfViewer(true);
    setResourcesViewed(prev => new Set([...prev, `${currentVideo.week}-${currentVideo.day}-slides`]));
  };

  const openExternalLink = (url, title) => {
    if (window.confirm(`You are leaving the learning platform to visit: ${title}\n\nContinue?`)) {
      window.open(url, '_blank');
      setResourcesViewed(prev => new Set([...prev, `${currentVideo.week}-${currentVideo.day}-${url}`]));
    }
  };

  if (!user || !selectedCourse) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#813588]/10 to-[#FF8A3D]/10">
      {/* Header */}
      <div className="h-16 bg-gradient-to-r from-[#813588] to-[#FF8A3D] sticky top-0 z-50 shadow-lg">
        <div className="h-full px-6 flex items-center justify-between max-w-7xl mx-auto">
          {/* Left - Breadcrumb */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => {
                const course = localStorage.getItem('selectedCourse');
                if (course) {
                  const courseData = JSON.parse(course);
                  navigate(`/student/course-details/${courseData.id}`);
                } else {
                  navigate('/student/programs');
                }
              }}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors flex items-center space-x-2"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
              <span className="text-sm text-white">Back</span>
            </button>
            <span className="font-bold text-white">{selectedCourse.title}</span>
            <span className="text-white/70">•</span>
            <span className="text-white/90">Week {currentVideo.week}</span>
            <span className="text-white/70">•</span>
            <span className="text-white font-semibold bg-white/20 px-2 py-1 rounded-full text-xs">Day {currentVideo.day}</span>
          </div>
          
          {/* Center - Lecture Title */}
          <div className="flex-1 text-center px-8">
            <h1 className="text-lg font-bold text-white truncate">
              {currentVideo.title}
            </h1>
          </div>
          
          {/* Right - Controls */}
          <div className="flex items-center space-x-4">
            {/* Progress */}
            <div className="text-right">
              <div className="text-xs text-white/90 mb-1 font-medium">Progress: {currentVideo.day} / {currentVideo.week === 24 ? 1 : 6}</div>
              <div className="w-20 h-2 bg-white/30 rounded-full overflow-hidden">
                <div className="h-2 bg-white rounded-full transition-all duration-500" style={{width: `${(currentVideo.day / (currentVideo.week === 24 ? 1 : 6)) * 100}%`}}></div>
              </div>
            </div>
            
            {/* Notes */}
            <button onClick={() => setShowNotes(!showNotes)} className="p-2.5 hover:bg-white/20 rounded-xl transition-all duration-200">
              <FileText className="h-5 w-5 text-white" />
            </button>
            
            {/* Bookmark */}
            <button onClick={() => setIsBookmarked(!isBookmarked)} className="p-2.5 hover:bg-white/20 rounded-xl transition-all duration-200">
              <Star className={`h-5 w-5 transition-all duration-200 ${isBookmarked ? 'text-yellow-300 fill-current' : 'text-white'}`} />
            </button>
            
            {/* Notifications */}
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2.5 hover:bg-white/20 rounded-xl transition-colors"
              >
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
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
                        onClick={() => openNotification(notification)}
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
                            }`}>{notification.message}</h4>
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
            <div className="relative">
              <button onClick={() => setShowProfile(!showProfile)} className="w-10 h-10 bg-white/20 text-white rounded-xl flex items-center justify-center text-sm font-bold hover:bg-white/30 transition-all duration-200">
                {user.name?.charAt(0) || 'U'}
              </button>
              {showProfile && (
                <div className="absolute right-0 top-12 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-2 z-50 animate-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-3 bg-gradient-to-r from-[#813588]/10 to-[#FF8A3D]/10 rounded-t-2xl border-b border-gray-100/50">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#813588] to-[#FF8A3D] rounded-xl flex items-center justify-center shadow-lg">
                        <span className="text-sm font-bold text-white">{user?.name?.charAt(0) || 'A'}</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{user?.name || 'Alex Student'}</p>
                        <p className="text-xs text-gray-600">{user?.email || 'alex@student.com'}</p>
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

      {/* Main Content */}
      <div className="h-[calc(100vh-64px)]">
        <div className="flex h-full max-w-7xl mx-auto">
          {/* Left Sidebar */}
          <div className="w-80 bg-white/95 backdrop-blur-sm border-r border-gray-200 flex flex-col shadow-lg">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-[#813588]/10 to-[#FF8A3D]/10">
              <h2 className="text-xl font-bold text-[#813588]">{selectedCourse.title}</h2>
              <p className="text-sm text-gray-600 mt-1 font-medium">24 Weeks • 139 Lessons</p>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {Array.from({length: 24}, (_, weekIndex) => {
                const weekNum = weekIndex + 1;
                const isExpanded = expandedWeeks[weekNum];
                const daysInWeek = weekNum === 24 ? 1 : 6;
                
                return (
                  <div key={weekNum} className="border-b border-gray-100">
                    <button
                      onClick={() => toggleWeek(weekNum)}
                      className="w-full px-6 py-4 flex items-center text-left hover:bg-gray-50 transition-all duration-200 group"
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 text-[#813588] mr-3 transition-transform duration-200" />
                      ) : (
                        <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-[#813588] mr-3 transition-all duration-200" />
                      )}
                      <span className="text-gray-900 font-semibold group-hover:text-[#813588] transition-colors">Week {weekNum}</span>
                      <div className="ml-auto bg-gradient-to-r from-[#813588] to-[#FF8A3D] text-white px-3 py-1 rounded-full text-xs font-bold">
                        {daysInWeek}
                      </div>
                    </button>
                    
                    {isExpanded && (
                      <div className="pb-2">
                        {Array.from({length: daysInWeek}, (_, dayIndex) => {
                          const dayNum = dayIndex + 1;
                          const isAccessible = isVideoAccessible(weekNum, dayNum);
                          const isCompleted = isVideoCompleted(weekNum, dayNum);
                          const isActive = currentVideo.week === weekNum && currentVideo.day === dayNum;
                          
                          return (
                            <button
                              key={dayNum}
                              onClick={() => selectVideo(weekNum, dayNum)}
                              disabled={!isAccessible}
                              className={`w-full px-10 py-3 flex items-center text-left text-sm transition-all duration-200 ${
                                isActive 
                                  ? 'bg-gradient-to-r from-[#813588]/10 to-[#FF8A3D]/10 text-[#813588] border-r-4 border-[#813588]' 
                                  : isAccessible 
                                    ? 'hover:bg-gray-50 text-gray-700 hover:text-[#813588]' 
                                    : 'text-gray-400 cursor-not-allowed'
                              }`}
                            >
                              <div className="mr-3">
                                {isCompleted ? (
                                  <CheckCircle className="h-4 w-4 text-green-500" />
                                ) : isAccessible ? (
                                  <div className={`w-3 h-3 rounded-full transition-all duration-200 ${isActive ? 'bg-[#813588]' : 'bg-gray-300'}`}></div>
                                ) : (
                                  <Lock className="h-4 w-4 text-gray-400" />
                                )}
                              </div>
                              <span className="flex-1 font-medium">
                                Day {dayNum}: {getVideoTitle(weekNum, dayNum)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center - Video Area */}
          <div className="flex-1 px-8 py-6 overflow-y-auto bg-white">
            {/* Course Info Bar */}
            <div className="bg-gradient-to-r from-[#813588]/10 to-[#FF8A3D]/10 rounded-2xl border border-[#813588]/20 p-6 mb-6 shadow-sm">
              <h2 className="text-2xl font-bold text-[#813588] mb-3">{currentVideo.title}</h2>
              <div className="flex items-center space-x-8 text-sm">
                <div className="flex items-center space-x-2 bg-white/70 px-3 py-2 rounded-xl">
                  <span className="font-bold text-[#813588]">Duration:</span>
                  <span className="text-gray-700 font-medium">28 minutes</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/70 px-3 py-2 rounded-xl">
                  <span className="font-bold text-[#813588]">Language:</span>
                  <span className="text-gray-700 font-medium">English</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/70 px-3 py-2 rounded-xl">
                  <span className="font-bold text-[#813588]">Level:</span>
                  <span className="text-gray-700 font-medium">Beginner</span>
                </div>
              </div>
            </div>
            
            {/* Video Player */}
            <div className="mx-auto mb-8" style={{width: '800px', maxWidth: '100%'}}>
              <div className="bg-black rounded-2xl overflow-hidden shadow-xl" style={{aspectRatio: '16/9'}}>
                <iframe
                  src={`https://www.youtube.com/embed/${currentVideo.videoId}?si=gTZYxfOunECf2jXj`}
                  title={currentVideo.title}
                  className="w-full h-full"
                  style={{border: 'none'}}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="w-80 bg-white border-l border-gray-200 flex flex-col overflow-y-auto shadow-sm">
            <div className="p-6 space-y-6">
              {/* Lecture Info Card */}
              <div className="bg-gradient-to-br from-[#813588]/5 to-[#FF8A3D]/5 rounded-2xl p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Current Lesson</h3>
                <p className="text-gray-700 mb-4 font-semibold">{currentVideo.title}</p>
                <div className="flex items-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">⏱</span>
                    <span className="font-medium">28 minutes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">👥</span>
                    <span className="font-medium">2.5k+ students</span>
                  </div>
                </div>
              </div>
              
              {/* Action Card */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                {!isVideoCompleted(currentVideo.week, currentVideo.day) ? (
                  <button
                    onClick={markAsComplete}
                    className="w-full bg-gradient-to-r from-[#813588] to-[#FF8A3D] text-white py-4 px-4 rounded-2xl font-bold hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-3"
                  >
                    <CheckCircle className="w-6 h-6" />
                    <span>Mark as Completed</span>
                  </button>
                ) : (
                  <div className="w-full bg-green-50 text-green-700 py-4 px-4 rounded-2xl font-bold text-center border-2 border-green-200 flex items-center justify-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <span>Completed ✨</span>
                  </div>
                )}
              </div>
              
              {/* Resources */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Resources</h3>
                
                {/* Slides PDF */}
                <div className="space-y-3 mb-6">
                  <button
                    onClick={() => openPdf(getLectureResources(currentVideo.week, currentVideo.day).slides)}
                    className="w-full flex items-center space-x-4 p-4 bg-gradient-to-r from-[#813588]/10 to-[#FF8A3D]/10 hover:from-[#813588]/20 hover:to-[#FF8A3D]/20 rounded-2xl transition-all duration-200 border border-gray-200"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-[#813588] to-[#FF8A3D] rounded-xl flex items-center justify-center">
                      <span className="text-white text-lg">📄</span>
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-sm font-bold text-gray-900">Lecture Slides</div>
                      <div className="text-xs text-gray-600 font-medium">PDF format</div>
                    </div>
                  </button>
                </div>
                
                {/* Reference Docs */}
                <div className="space-y-3 mb-6">
                  <h4 className="text-sm font-bold text-[#813588]">Documentation</h4>
                  {getLectureResources(currentVideo.week, currentVideo.day).docs.map((doc, index) => (
                    <button
                      key={index}
                      onClick={() => openExternalLink(doc.url, doc.title)}
                      className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-all duration-200"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">📚</span>
                        <div className="text-left">
                          <div className="text-sm font-semibold text-gray-700">{doc.title}</div>
                          <div className="text-xs text-gray-500 font-medium">{doc.source}</div>
                        </div>
                      </div>
                      <span className="text-[#FF8A3D] text-sm">↗</span>
                    </button>
                  ))}
                </div>
                
                {/* External Links */}
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-[#813588]">Practice Tools</h4>
                  {getLectureResources(currentVideo.week, currentVideo.day).external.map((link, index) => (
                    <button
                      key={index}
                      onClick={() => openExternalLink(link.url, link.title)}
                      className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-all duration-200"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">🔗</span>
                        <div className="text-left">
                          <div className="text-sm font-semibold text-gray-700">{link.title}</div>
                          <div className="text-xs text-gray-500 font-medium">{link.description}</div>
                        </div>
                      </div>
                      <span className="text-[#FF8A3D] text-sm">↗</span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Navigation */}
              <div className="mt-auto pt-6 border-t border-gray-200">
                <div className="flex justify-between space-x-4">
                  <button 
                    onClick={() => {
                      const prevDay = currentVideo.day - 1;
                      const prevWeek = currentVideo.week;
                      if (prevDay >= 1) {
                        selectVideo(prevWeek, prevDay);
                      } else if (prevWeek > 1) {
                        const prevWeekDays = prevWeek - 1 === 24 ? 1 : 6;
                        selectVideo(prevWeek - 1, prevWeekDays);
                      }
                    }}
                    disabled={currentVideo.week === 1 && currentVideo.day === 1}
                    className="flex-1 flex items-center justify-center space-x-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-xl font-bold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>
                  <button 
                    onClick={() => {
                      const nextDay = currentVideo.day + 1;
                      const nextWeek = currentVideo.week;
                      const daysInCurrentWeek = currentVideo.week === 24 ? 1 : 6;
                      if (nextDay <= daysInCurrentWeek) {
                        selectVideo(nextWeek, nextDay);
                      } else if (nextWeek < 24) {
                        selectVideo(nextWeek + 1, 1);
                      }
                    }}
                    disabled={currentVideo.week === 24 && currentVideo.day === 1}
                    className="flex-1 flex items-center justify-center space-x-2 text-sm bg-gradient-to-r from-[#813588] to-[#FF8A3D] hover:shadow-lg text-white py-3 px-4 rounded-xl font-bold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>Next</span>
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notes Panel */}
      {showNotes && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-96 bg-white h-full shadow-2xl border-l border-gray-200">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-bold text-[#813588] text-lg">Notes</h3>
              <button onClick={() => setShowNotes(false)} className="text-gray-500 hover:text-[#813588] transition-colors text-xl font-bold">
                ×
              </button>
            </div>
            <div className="p-6">
              <textarea 
                className="w-full h-80 border-2 border-gray-300 rounded-2xl p-4 text-sm focus:ring-4 focus:ring-[#813588]/20 focus:border-[#813588] transition-all duration-200 resize-none font-medium"
                placeholder="Take notes for this lecture..."
              ></textarea>
              <button className="w-full mt-4 bg-gradient-to-r from-[#813588] to-[#FF8A3D] text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-200">
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseDashboard;