import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, Filter, Star, Clock, Users, BookOpen, ChevronDown, X, Bell, User, Settings, LogOut, ArrowLeft } from 'lucide-react';

const AllPrograms = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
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

  const categories = ['All', 'Web Development', 'Data Science', 'Mobile Development', 'DevOps', 'AI/ML', 'Cybersecurity', 'Cloud Computing', 'Blockchain', 'UI/UX Design', 'Digital Marketing'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const durations = ['All', '1-4 weeks', '1-3 months', '3-6 months', '6+ months'];
  const priceRanges = ['All', 'Free', '₹1-5000', '₹5000-15000', '₹15000+'];

  const courses = [
    // Featured Courses from Course Selection
    { id: 'frontend', title: "Web Development", category: "Web Development", level: "Beginner", duration: "3-6 months", price: 0, rating: 4.8, students: 2500, image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop", instructor: "React Expert", lessons: 120 },
    { id: 'backend', title: "Backend Development", category: "Web Development", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.7, students: 1800, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop", instructor: "Node.js Pro", lessons: 95 },
    { id: 'fullstack', title: "Full Stack Development", category: "Web Development", level: "Intermediate", duration: "3-6 months", price: 0, rating: 4.9, students: 3200, image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop", instructor: "Full Stack Master", lessons: 150 },
    { id: 'datascience', title: "Data Science & AI", category: "Data Science", level: "Advanced", duration: "3-6 months", price: 0, rating: 4.6, students: 1500, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop", instructor: "AI Specialist", lessons: 140 },
    { id: 'mobile', title: "Mobile App Development", category: "Mobile Development", level: "Intermediate", duration: "3-6 months", price: 0, rating: 4.5, students: 1200, image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop", instructor: "Mobile Expert", lessons: 110 },
    { id: 'devops', title: "DevOps & Cloud", category: "DevOps", level: "Advanced", duration: "3-6 months", price: 0, rating: 4.4, students: 900, image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400&h=250&fit=crop", instructor: "Cloud Architect", lessons: 170 },
    
    // Web Development
    { id: 'web-development-bootcamp', title: "Complete Web Development Bootcamp", category: "Web Development", level: "Beginner", duration: "3-6 months", price: 0, rating: 4.8, students: 15420, image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop", instructor: "John Smith", lessons: 120 },
    { id: 'react-redux', title: "Advanced React & Redux", category: "Web Development", level: "Advanced", duration: "1-3 months", price: 0, rating: 4.9, students: 8750, image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop", instructor: "Sarah Johnson", lessons: 85 },
    { id: 'nodejs-backend', title: "Node.js Backend Development", category: "Web Development", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.7, students: 6890, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop", instructor: "Mike Chen", lessons: 95 },
    { id: 'fullstack-javascript', title: "Full Stack JavaScript", category: "Web Development", level: "Intermediate", duration: "3-6 months", price: 0, rating: 4.8, students: 12340, image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop", instructor: "Emily Davis", lessons: 150 },
    { id: 'vuejs-guide', title: "Vue.js Complete Guide", category: "Web Development", level: "Beginner", duration: "1-3 months", price: 0, rating: 4.6, students: 4560, image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=250&fit=crop", instructor: "Alex Wilson", lessons: 70 },
    
    // Data Science
    { id: 'data-science-python', title: "Data Science with Python", category: "Data Science", level: "Beginner", duration: "3-6 months", price: 0, rating: 4.9, students: 18750, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop", instructor: "Dr. Lisa Wang", lessons: 140 },
    { id: 'machine-learning', title: "Machine Learning Masterclass", category: "Data Science", level: "Advanced", duration: "6+ months", price: 0, rating: 4.8, students: 9870, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop", instructor: "Prof. David Kumar", lessons: 180 },
    { id: 'tableau-visualization', title: "Data Visualization with Tableau", category: "Data Science", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.7, students: 7650, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop", instructor: "Anna Rodriguez", lessons: 60 },
    { id: 'sql-analysis', title: "SQL for Data Analysis", category: "Data Science", level: "Beginner", duration: "1-4 weeks", price: 0, rating: 4.6, students: 11230, image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=250&fit=crop", instructor: "Tom Anderson", lessons: 45 },
    { id: 'tensorflow-deep-learning', title: "Deep Learning with TensorFlow", category: "Data Science", level: "Advanced", duration: "3-6 months", price: 0, rating: 4.9, students: 5670, image: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=400&h=250&fit=crop", instructor: "Dr. Maria Santos", lessons: 160 },
    
    // Mobile Development
    { id: 11, title: "React Native Development", category: "Mobile Development", level: "Intermediate", duration: "3-6 months", price: 0, rating: 4.7, students: 8940, image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop", instructor: "James Lee", lessons: 110 },
    { id: 12, title: "Flutter Complete Course", category: "Mobile Development", level: "Beginner", duration: "3-6 months", price: 0, rating: 4.8, students: 12450, image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop", instructor: "Priya Sharma", lessons: 125 },
    { id: 13, title: "iOS Development with Swift", category: "Mobile Development", level: "Intermediate", duration: "3-6 months", price: 0, rating: 4.6, students: 6780, image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&h=250&fit=crop", instructor: "Robert Kim", lessons: 135 },
    { id: 14, title: "Android Development Kotlin", category: "Mobile Development", level: "Beginner", duration: "3-6 months", price: 0, rating: 4.7, students: 9560, image: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=400&h=250&fit=crop", instructor: "Nina Patel", lessons: 130 },
    
    // DevOps
    { id: 15, title: "DevOps Engineering Complete", category: "DevOps", level: "Intermediate", duration: "6+ months", price: 0, rating: 4.8, students: 7890, image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400&h=250&fit=crop", instructor: "Chris Thompson", lessons: 170 },
    { id: 16, title: "Docker & Kubernetes", category: "DevOps", level: "Advanced", duration: "1-3 months", price: 0, rating: 4.9, students: 5670, image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=400&h=250&fit=crop", instructor: "Ahmed Hassan", lessons: 80 },
    { id: 17, title: "AWS Cloud Practitioner", category: "DevOps", level: "Beginner", duration: "1-3 months", price: 0, rating: 4.7, students: 13450, image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop", instructor: "Jennifer Brown", lessons: 90 },
    
    // AI/ML
    { id: 18, title: "Artificial Intelligence Fundamentals", category: "AI/ML", level: "Beginner", duration: "3-6 months", price: 0, rating: 4.8, students: 11230, image: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=400&h=250&fit=crop", instructor: "Dr. Alan Turing", lessons: 145 },
    { id: 19, title: "Computer Vision with OpenCV", category: "AI/ML", level: "Advanced", duration: "3-6 months", price: 0, rating: 4.9, students: 4560, image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=250&fit=crop", instructor: "Dr. Vision AI", lessons: 120 },
    { id: 20, title: "Natural Language Processing", category: "AI/ML", level: "Advanced", duration: "3-6 months", price: 0, rating: 4.8, students: 3890, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop", instructor: "Dr. NLP Expert", lessons: 135 },
    
    // Cybersecurity
    { id: 21, title: "Ethical Hacking Complete", category: "Cybersecurity", level: "Intermediate", duration: "6+ months", price: 0, rating: 4.9, students: 8760, image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=250&fit=crop", instructor: "Security Pro", lessons: 200 },
    { id: 22, title: "Network Security Fundamentals", category: "Cybersecurity", level: "Beginner", duration: "1-3 months", price: 0, rating: 4.7, students: 6540, image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop", instructor: "Net Secure", lessons: 75 },
    
    // Cloud Computing
    { id: 23, title: "Azure Cloud Solutions", category: "Cloud Computing", level: "Intermediate", duration: "3-6 months", price: 0, rating: 4.8, students: 7890, image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=250&fit=crop", instructor: "Cloud Expert", lessons: 115 },
    { id: 24, title: "Google Cloud Platform", category: "Cloud Computing", level: "Beginner", duration: "1-3 months", price: 0, rating: 4.6, students: 5670, image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=250&fit=crop", instructor: "GCP Master", lessons: 85 },
    
    // Blockchain
    { id: 25, title: "Blockchain Development", category: "Blockchain", level: "Advanced", duration: "3-6 months", price: 0, rating: 4.8, students: 3450, image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=250&fit=crop", instructor: "Crypto Dev", lessons: 140 },
    { id: 26, title: "Smart Contract Development", category: "Blockchain", level: "Advanced", duration: "1-3 months", price: 0, rating: 4.9, students: 2340, image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400&h=250&fit=crop", instructor: "Smart Dev", lessons: 95 },
    
    // UI/UX Design
    { id: 27, title: "UI/UX Design Masterclass", category: "UI/UX Design", level: "Beginner", duration: "3-6 months", price: 0, rating: 4.8, students: 14560, image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop", instructor: "Design Pro", lessons: 120 },
    { id: 28, title: "Figma Complete Guide", category: "UI/UX Design", level: "Beginner", duration: "1-3 months", price: 0, rating: 4.7, students: 9870, image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=250&fit=crop", instructor: "Figma Expert", lessons: 65 },
    { id: 29, title: "Adobe XD Prototyping", category: "UI/UX Design", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.6, students: 7650, image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=400&h=250&fit=crop", instructor: "XD Master", lessons: 70 },
    
    // Digital Marketing
    { id: 30, title: "Digital Marketing Complete", category: "Digital Marketing", level: "Beginner", duration: "3-6 months", price: 0, rating: 4.7, students: 16780, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop", instructor: "Marketing Guru", lessons: 110 },
    { id: 31, title: "SEO & Content Marketing", category: "Digital Marketing", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.8, students: 12340, image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=250&fit=crop", instructor: "SEO Expert", lessons: 85 },
    { id: 32, title: "Social Media Marketing", category: "Digital Marketing", level: "Beginner", duration: "1-4 weeks", price: 0, rating: 4.6, students: 18900, image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop", instructor: "Social Pro", lessons: 50 },
    
    // Additional courses to reach 50+
    { id: 33, title: "Python for Beginners", category: "Web Development", level: "Beginner", duration: "1-3 months", price: 0, rating: 4.7, students: 22340, image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop", instructor: "Python Master", lessons: 80 },
    { id: 34, title: "Java Programming Complete", category: "Web Development", level: "Intermediate", duration: "3-6 months", price: 0, rating: 4.8, students: 15670, image: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=250&fit=crop", instructor: "Java Expert", lessons: 125 },
    { id: 35, title: "C++ Advanced Programming", category: "Web Development", level: "Advanced", duration: "3-6 months", price: 0, rating: 4.6, students: 8900, image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&h=250&fit=crop", instructor: "C++ Pro", lessons: 140 },
    { id: 36, title: "PHP & MySQL Development", category: "Web Development", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.5, students: 11230, image: "https://images.unsplash.com/photo-1599507593499-a3f7d7d97667?w=400&h=250&fit=crop", instructor: "PHP Developer", lessons: 90 },
    { id: 37, title: "Ruby on Rails", category: "Web Development", level: "Intermediate", duration: "3-6 months", price: 0, rating: 4.7, students: 6780, image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=400&h=250&fit=crop", instructor: "Rails Master", lessons: 115 },
    { id: 38, title: "Django Web Framework", category: "Web Development", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.8, students: 9560, image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop", instructor: "Django Pro", lessons: 95 },
    { id: 39, title: "Angular Complete Guide", category: "Web Development", level: "Intermediate", duration: "3-6 months", price: 0, rating: 4.7, students: 12450, image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop", instructor: "Angular Expert", lessons: 120 },
    { id: 40, title: "Laravel PHP Framework", category: "Web Development", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.6, students: 7890, image: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=400&h=250&fit=crop", instructor: "Laravel Dev", lessons: 85 },
    { id: 41, title: "MongoDB Database", category: "Data Science", level: "Beginner", duration: "1-4 weeks", price: 0, rating: 4.5, students: 13450, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop", instructor: "Mongo Expert", lessons: 55 },
    { id: 42, title: "PostgreSQL Advanced", category: "Data Science", level: "Advanced", duration: "1-3 months", price: 0, rating: 4.8, students: 8760, image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=250&fit=crop", instructor: "SQL Master", lessons: 75 },
    { id: 43, title: "Power BI Analytics", category: "Data Science", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.7, students: 10230, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop", instructor: "BI Expert", lessons: 80 },
    { id: 44, title: "R Programming for Data", category: "Data Science", level: "Beginner", duration: "1-3 months", price: 0, rating: 4.6, students: 9870, image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=250&fit=crop", instructor: "R Analyst", lessons: 70 },
    { id: 45, title: "Spark Big Data", category: "Data Science", level: "Advanced", duration: "3-6 months", price: 0, rating: 4.9, students: 4560, image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=250&fit=crop", instructor: "Big Data Pro", lessons: 130 },
    { id: 46, title: "Xamarin Development", category: "Mobile Development", level: "Intermediate", duration: "3-6 months", price: 0, rating: 4.5, students: 5670, image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=400&h=250&fit=crop", instructor: "Xamarin Dev", lessons: 110 },
    { id: 47, title: "Ionic Framework", category: "Mobile Development", level: "Beginner", duration: "1-3 months", price: 0, rating: 4.6, students: 8900, image: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=400&h=250&fit=crop", instructor: "Ionic Expert", lessons: 85 },
    { id: 48, title: "Jenkins CI/CD", category: "DevOps", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.7, students: 7650, image: "https://images.unsplash.com/photo-1667372393086-9d4001d51cf1?w=400&h=250&fit=crop", instructor: "CI/CD Master", lessons: 75 },
    { id: 49, title: "Terraform Infrastructure", category: "DevOps", level: "Advanced", duration: "1-3 months", price: 0, rating: 4.8, students: 5430, image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop", instructor: "Terraform Pro", lessons: 90 },
    { id: 50, title: "Ansible Automation", category: "DevOps", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.6, students: 6780, image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400&h=250&fit=crop", instructor: "Ansible Expert", lessons: 80 },
    { id: 51, title: "Penetration Testing", category: "Cybersecurity", level: "Advanced", duration: "6+ months", price: 0, rating: 4.9, students: 3450, image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=400&h=250&fit=crop", instructor: "PenTest Pro", lessons: 220 },
    { id: 52, title: "CISSP Certification Prep", category: "Cybersecurity", level: "Advanced", duration: "3-6 months", price: 0, rating: 4.8, students: 4560, image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&h=250&fit=crop", instructor: "Security Cert", lessons: 180 },
    { id: 53, title: "Sketch Design Tool", category: "UI/UX Design", level: "Beginner", duration: "1-4 weeks", price: 0, rating: 4.5, students: 8900, image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=400&h=250&fit=crop", instructor: "Sketch Master", lessons: 45 },
    { id: 54, title: "InVision Prototyping", category: "UI/UX Design", level: "Intermediate", duration: "1-4 weeks", price: 0, rating: 4.6, students: 6780, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=250&fit=crop", instructor: "InVision Pro", lessons: 50 },
    { id: 55, title: "Google Ads Mastery", category: "Digital Marketing", level: "Intermediate", duration: "1-3 months", price: 0, rating: 4.7, students: 14560, image: "https://images.unsplash.com/photo-1562577309-2592ab84b1bc?w=400&h=250&fit=crop", instructor: "Ads Expert", lessons: 90 }
  ];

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

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;
    const matchesDuration = selectedDuration === 'All' || course.duration === selectedDuration;
    const matchesPrice = priceRange === 'All' || 
                        (priceRange === 'Free' && course.price === 0) ||
                        (priceRange === '₹1-5000' && course.price > 0 && course.price <= 5000) ||
                        (priceRange === '₹5000-15000' && course.price > 5000 && course.price <= 15000) ||
                        (priceRange === '₹15000+' && course.price > 15000);

    return matchesSearch && matchesCategory && matchesLevel && matchesDuration && matchesPrice;
  });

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Colorful Navbar */}
      <nav className="bg-white text-gray-900 shadow-sm fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/student/programs')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center space-x-2"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-600">Back</span>
              </button>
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
              <div className="relative" ref={profileRef}>
                <div 
                  onClick={() => setShowProfile(!showProfile)}
                  className="w-10 h-10 bg-gradient-to-br from-[#FF8A3D] to-[#FF6A3D] rounded-xl flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform"
                >
                  <span className="text-sm font-bold text-white">A</span>
                </div>
                
                {/* Dropdown Menu */}
                {showProfile && (
                  <div className="absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-2 z-50 animate-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 bg-gradient-to-r from-[#813588]/10 to-[#FF8A3D]/10 rounded-t-2xl border-b border-gray-100/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#813588] to-[#FF8A3D] rounded-xl flex items-center justify-center shadow-lg">
                          <span className="text-sm font-bold text-white">A</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">Alex Student</p>
                          <p className="text-xs text-gray-600">alex@student.com</p>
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

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#813588] to-[#FF8A3D] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Explore All Programs
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Discover 50+ premium courses designed to accelerate your career. From beginner to advanced levels, find the perfect program for your learning journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="text-white/90 text-lg font-medium">
              🎯 {filteredCourses.length} courses available
            </div>
            <div className="text-white/90 text-lg font-medium">
              👨‍🎓 Join 500,000+ students
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search courses, instructors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#813588] focus:border-transparent"
                />
              </div>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-6 py-3 bg-[#813588] text-white rounded-lg hover:bg-[#813588]/90 transition-colors"
            >
              <Filter className="w-5 h-5" />
              <span>Filters</span>
            </button>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#813588] focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Level Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                  <select
                    value={selectedLevel}
                    onChange={(e) => setSelectedLevel(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#813588] focus:border-transparent"
                  >
                    {levels.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>

                {/* Duration Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                  <select
                    value={selectedDuration}
                    onChange={(e) => setSelectedDuration(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#813588] focus:border-transparent"
                  >
                    {durations.map(duration => (
                      <option key={duration} value={duration}>{duration}</option>
                    ))}
                  </select>
                </div>

                {/* Price Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#813588] focus:border-transparent"
                  >
                    {priceRanges.map(range => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Clear Filters */}
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedLevel('All');
                    setSelectedDuration('All');
                    setPriceRange('All');
                    setSearchTerm('');
                  }}
                  className="text-[#813588] hover:text-[#813588]/80 font-medium"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCourses.map((course) => (
            <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 hover:scale-105 group">
              <div className="relative">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                    course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {course.level}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-current" />
                    <span className="text-xs font-medium">{course.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-5 h-64 flex flex-col">
                <div className="mb-2">
                  <span className="text-xs text-[#813588] font-medium bg-[#813588]/10 px-2 py-1 rounded-full">
                    {course.category}
                  </span>
                </div>

                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#813588] transition-colors">
                  {course.title}
                </h3>

                <p className="text-sm text-gray-600 mb-3">By {course.instructor}</p>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <BookOpen className="w-4 h-4" />
                    <span>{course.lessons} lessons</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students.toLocaleString()} students</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <div className="text-2xl font-bold text-green-600">
                    Free
                  </div>
                  <button 
                    onClick={() => window.location.href = `/student/course-details/${course.id}`}
                    className="bg-gradient-to-r from-[#813588] to-[#FF8A3D] text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105 flex items-center space-x-2 group"
                  >
                    <span className="text-sm font-medium">Enroll</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedLevel('All');
                setSelectedDuration('All');
                setPriceRange('All');
                setSearchTerm('');
              }}
              className="bg-[#813588] text-white px-6 py-3 rounded-lg hover:bg-[#813588]/90 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>

      {/* Attractive Footer Card */}
      <div className="bg-gradient-to-r from-[#813588] via-[#FF8A3D] to-[#813588] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">🎓</div>
                <div className="text-left">
                  <h3 className="text-xl font-bold text-white">Start Your Learning Journey Today!</h3>
                  <p className="text-white/80 text-sm">Join 500,000+ students learning for free</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-white/90">
                <div className="text-center">
                  <div className="text-2xl font-bold">55+</div>
                  <div className="text-xs">Free Courses</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-xs">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">100%</div>
                  <div className="text-xs">Free Access</div>
                </div>
              </div>
              
              <button className="bg-white text-[#813588] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg">
                🚀 Get Started
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Popup Modal */}
      {selectedNotification && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${
                    selectedNotification.type === 'info' ? 'bg-blue-500' :
                    selectedNotification.type === 'success' ? 'bg-green-500' :
                    'bg-orange-500'
                  }`}></div>
                  <h3 className="text-lg font-bold text-gray-900">Notification</h3>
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
    </div>
  );
};

export default AllPrograms;