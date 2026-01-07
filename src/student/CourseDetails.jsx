import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { realAuth } from '../services/realAuth';
import { ArrowLeft, Clock, Users, Award, CheckCircle, Play, Star, Calendar, BookOpen, Video, FileText, Trophy, Target, Bell, User, Settings, LogOut } from 'lucide-react';

const CourseDetails = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const { courseId } = useParams();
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

  useEffect(() => {
    const currentUser = realAuth.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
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

  // Complete course data for ALL courses from AllPrograms
  const getCourseData = (id) => {
    const courseMap = {
      // Featured Courses
      'frontend': {
        title: 'Web Development',
        description: 'Master modern web development with React, JavaScript, and TypeScript. Build real-world projects and get ready for high-demand roles at top tech companies.',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
        category: 'Web Development',
        instructor: 'React Expert'
      },
      'backend': {
        title: 'Backend Development',
        description: 'Build robust backend applications with Node.js, Express, and databases. Learn server-side programming and API development.',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
        category: 'Web Development',
        instructor: 'Node.js Pro'
      },
      'fullstack': {
        title: 'Full Stack Development',
        description: 'Master both frontend and backend development. Build complete web applications from start to finish.',
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
        category: 'Web Development',
        instructor: 'Full Stack Master'
      },
      'datascience': {
        title: 'Data Science & AI',
        description: 'Learn data analysis, machine learning, and artificial intelligence. Work with real datasets and build predictive models.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
        category: 'Data Science',
        instructor: 'AI Specialist'
      },
      'mobile': {
        title: 'Mobile App Development',
        description: 'Build cross-platform mobile applications. Learn React Native, Flutter, and native development.',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop',
        category: 'Mobile Development',
        instructor: 'Mobile Expert'
      },
      'devops': {
        title: 'DevOps & Cloud',
        description: 'Master DevOps practices, cloud computing, and infrastructure automation. Learn Docker, Kubernetes, and CI/CD.',
        image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=400&fit=crop',
        category: 'DevOps',
        instructor: 'Cloud Architect'
      },
      
      // Web Development Courses
      'web-development-bootcamp': {
        title: 'Complete Web Development Bootcamp',
        description: 'Comprehensive bootcamp covering HTML, CSS, JavaScript, React, Node.js, and databases. Perfect for beginners.',
        image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop',
        category: 'Web Development',
        instructor: 'John Smith'
      },
      'react-redux': {
        title: 'Advanced React & Redux',
        description: 'Master advanced React patterns, hooks, context API, and Redux for state management. Build scalable applications.',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
        category: 'Web Development',
        instructor: 'Sarah Johnson'
      },
      'nodejs-backend': {
        title: 'Node.js Backend Development',
        description: 'Build robust backend applications with Node.js, Express, and databases. Learn API development.',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
        category: 'Web Development',
        instructor: 'Mike Chen'
      },
      'fullstack-javascript': {
        title: 'Full Stack JavaScript',
        description: 'Master full-stack development with JavaScript, Node.js, React, and MongoDB. Build complete applications.',
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
        category: 'Web Development',
        instructor: 'Emily Davis'
      },
      'vuejs-guide': {
        title: 'Vue.js Complete Guide',
        description: 'Learn Vue.js from basics to advanced concepts. Build modern, reactive web applications.',
        image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=400&fit=crop',
        category: 'Web Development',
        instructor: 'Alex Wilson'
      },
      
      // Data Science Courses
      'data-science-python': {
        title: 'Data Science with Python',
        description: 'Learn data analysis, visualization, and machine learning with Python. Master pandas, numpy, and scikit-learn.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
        category: 'Data Science',
        instructor: 'Dr. Lisa Wang'
      },
      'machine-learning': {
        title: 'Machine Learning Masterclass',
        description: 'Advanced machine learning course covering algorithms, deep learning, and AI applications.',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop',
        category: 'Data Science',
        instructor: 'Prof. David Kumar'
      },
      'tableau-visualization': {
        title: 'Data Visualization with Tableau',
        description: 'Create stunning data visualizations and interactive dashboards with Tableau.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
        category: 'Data Science',
        instructor: 'Anna Rodriguez'
      },
      'sql-analysis': {
        title: 'SQL for Data Analysis',
        description: 'Master SQL for data analysis and database management. Learn queries, joins, and advanced techniques.',
        image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop',
        category: 'Data Science',
        instructor: 'Tom Anderson'
      },
      'tensorflow-deep-learning': {
        title: 'Deep Learning with TensorFlow',
        description: 'Advanced deep learning course with TensorFlow. Build neural networks, CNNs, and RNNs.',
        image: 'https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=800&h=400&fit=crop',
        category: 'Data Science',
        instructor: 'Dr. Maria Santos'
      }
    };

    // Handle numeric IDs (11-55)
    const numericCourses = {
      11: { title: 'React Native Development', category: 'Mobile Development', instructor: 'James Lee', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop' },
      12: { title: 'Flutter Complete Course', category: 'Mobile Development', instructor: 'Priya Sharma', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop' },
      13: { title: 'iOS Development with Swift', category: 'Mobile Development', instructor: 'Robert Kim', image: 'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=800&h=400&fit=crop' },
      14: { title: 'Android Development Kotlin', category: 'Mobile Development', instructor: 'Nina Patel', image: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&h=400&fit=crop' },
      15: { title: 'DevOps Engineering Complete', category: 'DevOps', instructor: 'Chris Thompson', image: 'https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800&h=400&fit=crop' },
      16: { title: 'Docker & Kubernetes', category: 'DevOps', instructor: 'Ahmed Hassan', image: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?w=800&h=400&fit=crop' },
      17: { title: 'AWS Cloud Practitioner', category: 'DevOps', instructor: 'Jennifer Brown', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop' },
      18: { title: 'Artificial Intelligence Fundamentals', category: 'AI/ML', instructor: 'Dr. Alan Turing', image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=400&fit=crop' },
      19: { title: 'Computer Vision with OpenCV', category: 'AI/ML', instructor: 'Dr. Vision AI', image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=400&fit=crop' },
      20: { title: 'Natural Language Processing', category: 'AI/ML', instructor: 'Dr. NLP Expert', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop' },
      21: { title: 'Ethical Hacking Complete', category: 'Cybersecurity', instructor: 'Security Pro', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop' },
      22: { title: 'Network Security Fundamentals', category: 'Cybersecurity', instructor: 'Net Secure', image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop' },
      23: { title: 'Azure Cloud Solutions', category: 'Cloud Computing', instructor: 'Cloud Expert', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop' },
      24: { title: 'Google Cloud Platform', category: 'Cloud Computing', instructor: 'GCP Master', image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=400&fit=crop' },
      25: { title: 'Blockchain Development', category: 'Blockchain', instructor: 'Crypto Dev', image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop' },
      26: { title: 'Smart Contract Development', category: 'Blockchain', instructor: 'Smart Dev', image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&h=400&fit=crop' },
      27: { title: 'UI/UX Design Masterclass', category: 'UI/UX Design', instructor: 'Design Pro', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop' },
      28: { title: 'Figma Complete Guide', category: 'UI/UX Design', instructor: 'Figma Expert', image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=400&fit=crop' },
      29: { title: 'Adobe XD Prototyping', category: 'UI/UX Design', instructor: 'XD Master', image: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=800&h=400&fit=crop' },
      30: { title: 'Digital Marketing Complete', category: 'Digital Marketing', instructor: 'Marketing Guru', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop' },
      31: { title: 'SEO & Content Marketing', category: 'Digital Marketing', instructor: 'SEO Expert', image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=400&fit=crop' },
      32: { title: 'Social Media Marketing', category: 'Digital Marketing', instructor: 'Social Pro', image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=400&fit=crop' },
      33: { title: 'Python for Beginners', category: 'Web Development', instructor: 'Python Master', image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&h=400&fit=crop' },
      34: { title: 'Java Programming Complete', category: 'Web Development', instructor: 'Java Expert', image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=400&fit=crop' },
      35: { title: 'C++ Advanced Programming', category: 'Web Development', instructor: 'C++ Pro', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&h=400&fit=crop' },
      36: { title: 'PHP & MySQL Development', category: 'Web Development', instructor: 'PHP Developer', image: 'https://images.unsplash.com/photo-1599507593499-a3f7d7d97667?w=800&h=400&fit=crop' },
      37: { title: 'Ruby on Rails', category: 'Web Development', instructor: 'Rails Master', image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&h=400&fit=crop' },
      38: { title: 'Django Web Framework', category: 'Web Development', instructor: 'Django Pro', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop' },
      39: { title: 'Angular Complete Guide', category: 'Web Development', instructor: 'Angular Expert', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop' },
      40: { title: 'Laravel PHP Framework', category: 'Web Development', instructor: 'Laravel Dev', image: 'https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=800&h=400&fit=crop' },
      41: { title: 'MongoDB Database', category: 'Data Science', instructor: 'Mongo Expert', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop' },
      42: { title: 'PostgreSQL Advanced', category: 'Data Science', instructor: 'SQL Master', image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=400&fit=crop' },
      43: { title: 'Power BI Analytics', category: 'Data Science', instructor: 'BI Expert', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop' },
      44: { title: 'R Programming for Data', category: 'Data Science', instructor: 'R Analyst', image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=400&fit=crop' },
      45: { title: 'Spark Big Data', category: 'Data Science', instructor: 'Big Data Pro', image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&h=400&fit=crop' },
      46: { title: 'Xamarin Development', category: 'Mobile Development', instructor: 'Xamarin Dev', image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=800&h=400&fit=crop' },
      47: { title: 'Ionic Framework', category: 'Mobile Development', instructor: 'Ionic Expert', image: 'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=800&h=400&fit=crop' },
      48: { title: 'Jenkins CI/CD', category: 'DevOps', instructor: 'CI/CD Master', image: 'https://images.unsplash.com/photo-1667372393086-9d4001d51cf1?w=800&h=400&fit=crop' },
      49: { title: 'Terraform Infrastructure', category: 'DevOps', instructor: 'Terraform Pro', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop' },
      50: { title: 'Ansible Automation', category: 'DevOps', instructor: 'Ansible Expert', image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&h=400&fit=crop' },
      51: { title: 'Penetration Testing', category: 'Cybersecurity', instructor: 'PenTest Pro', image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=400&fit=crop' },
      52: { title: 'CISSP Certification Prep', category: 'Cybersecurity', instructor: 'Security Cert', image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=400&fit=crop' },
      53: { title: 'Sketch Design Tool', category: 'UI/UX Design', instructor: 'Sketch Master', image: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?w=800&h=400&fit=crop' },
      54: { title: 'InVision Prototyping', category: 'UI/UX Design', instructor: 'InVision Pro', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop' },
      55: { title: 'Google Ads Mastery', category: 'Digital Marketing', instructor: 'Ads Expert', image: 'https://images.unsplash.com/photo-1562577309-2592ab84b1bc?w=800&h=400&fit=crop' }
    };

    // Get base course data
    const baseData = courseMap[id] || numericCourses[parseInt(id)] || numericCourses[id];
    
    if (!baseData) {
      return {
        title: 'Course Not Found',
        description: 'This course is currently not available.',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
        category: 'General',
        instructor: 'Internzo Team'
      };
    }

    // Generate complete course data
    return {
      id: id,
      title: baseData.title,
      description: baseData.description || `Master ${baseData.title} with comprehensive hands-on training. Learn from industry experts and build real-world projects.`,
      image: baseData.image,
      duration: '3-6 months',
      sessions: '120+ lessons',
      students: '10,000+',
      rating: 4.8,
      level: 'Beginner to Advanced',
      category: baseData.category,
      instructor: baseData.instructor,
      skills: generateSkills(baseData.category, baseData.title),
      modules: generateModules(baseData.category, baseData.title),
      features: [
        '120+ Video Lessons',
        'Hands-on Projects',
        'Industry Certification',
        'Career Support',
        'Live Sessions',
        'Code Reviews',
        'Portfolio Building',
        'Interview Preparation'
      ],
      highlights: [
        'Learn from Industry Experts',
        'Build Real-world Projects',
        'Get Job-ready Skills',
        'Lifetime Access to Content'
      ]
    };
  };

  // Generate skills based on category and title
  const generateSkills = (category, title) => {
    const skillMap = {
      'Web Development': ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Git', 'APIs', 'Databases'],
      'Mobile Development': ['React Native', 'Flutter', 'iOS', 'Android', 'Mobile UI', 'App Store'],
      'Data Science': ['Python', 'Pandas', 'NumPy', 'Machine Learning', 'Data Visualization', 'SQL'],
      'DevOps': ['Docker', 'Kubernetes', 'CI/CD', 'Cloud', 'Infrastructure', 'Automation'],
      'AI/ML': ['Python', 'TensorFlow', 'Machine Learning', 'Deep Learning', 'Neural Networks', 'AI'],
      'Cybersecurity': ['Security', 'Penetration Testing', 'Network Security', 'Ethical Hacking', 'Compliance'],
      'Cloud Computing': ['AWS', 'Azure', 'GCP', 'Cloud Architecture', 'Serverless', 'DevOps'],
      'Blockchain': ['Blockchain', 'Smart Contracts', 'Solidity', 'Cryptocurrency', 'DeFi', 'Web3'],
      'UI/UX Design': ['UI Design', 'UX Research', 'Figma', 'Prototyping', 'User Testing', 'Design Systems'],
      'Digital Marketing': ['SEO', 'Social Media', 'Content Marketing', 'Google Ads', 'Analytics', 'Strategy']
    };
    
    return skillMap[category] || ['Programming', 'Problem Solving', 'Project Management', 'Communication'];
  };

  // Generate modules based on category and title
  const generateModules = (category, title) => {
    return [
      { title: 'Fundamentals', weeks: 'Week 1-3', sessions: 30, description: `Learn the basics of ${title}` },
      { title: 'Intermediate Concepts', weeks: 'Week 4-6', sessions: 30, description: 'Build on your foundation with advanced topics' },
      { title: 'Advanced Techniques', weeks: 'Week 7-9', sessions: 30, description: 'Master professional-level skills' },
      { title: 'Real-world Projects', weeks: 'Week 10-12', sessions: 30, description: 'Apply your knowledge to build portfolio projects' }
    ];
  };

  const course = getCourseData(courseId);

  const handleStartLearning = () => {
    localStorage.setItem('selectedCourse', JSON.stringify(course));
    navigate('/student/course-dashboard');
  };

  const handleBack = () => {
    navigate('/student/programs');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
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
                  <Bell className="w-5 h-5 text-gray-600 group-hover:text-[#813588]" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-bold">{unreadCount}</span>
                    </span>
                  )}
                </button>
              </div>
              
              {/* Profile */}
              <div className="relative" ref={profileRef}>
                <div 
                  onClick={() => setShowProfile(!showProfile)}
                  className="w-10 h-10 bg-gradient-to-br from-[#FF8A3D] to-[#FF6A3D] rounded-xl flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform"
                >
                  <span className="text-sm font-bold text-white">{user?.name?.charAt(0) || 'A'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Dropdown */}
        {showNotifications && (
          <div className="absolute top-16 right-4 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-50">
            <div className="p-4 border-b border-gray-100">
              <h3 className="font-bold text-gray-900">Notifications</h3>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => openNotification(notification)}
                  className={`p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors ${
                    !notification.read ? 'bg-blue-50' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      notification.type === 'success' ? 'bg-green-500' :
                      notification.type === 'offer' ? 'bg-orange-500' : 'bg-blue-500'
                    }`}></div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900 font-medium">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                    </div>
                    {!notification.read && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile Dropdown */}
        {showProfile && (
          <div className="absolute right-0 mt-3 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 py-2 z-50 animate-in slide-in-from-top-2 duration-200">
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
      </nav>

      {/* Notification Modal */}
      {selectedNotification && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-gray-900">Notification</h3>
              <button 
                onClick={() => setSelectedNotification(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
            <p className="text-gray-700 mb-4">{selectedNotification.message}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{selectedNotification.time}</span>
              <button 
                onClick={() => setSelectedNotification(null)}
                className="bg-[#813588] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#813588]/90 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Course Hero Section */}
      <div className="pt-16 bg-gradient-to-br from-[#813588] via-[#813588] to-[#813588]/90 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div>
                <div className="inline-block px-4 py-2 bg-white/20 rounded-full text-sm font-medium mb-4">
                  {course.level}
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">{course.title}</h1>
                <p className="text-lg sm:text-xl text-gray-200 leading-relaxed mb-6">
                  {course.description}
                </p>
              </div>

              {/* Course Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center">
                  <Clock className="w-6 h-6 mx-auto mb-2 text-[#FF8A3D]" />
                  <div className="font-semibold text-sm">{course.duration}</div>
                  <div className="text-xs text-gray-300">Duration</div>
                </div>
                <div className="text-center">
                  <Video className="w-6 h-6 mx-auto mb-2 text-[#FF8A3D]" />
                  <div className="font-semibold text-sm">{course.sessions}</div>
                  <div className="text-xs text-gray-300">Sessions</div>
                </div>
                <div className="text-center">
                  <Users className="w-6 h-6 mx-auto mb-2 text-[#FF8A3D]" />
                  <div className="font-semibold text-sm">{course.students}</div>
                  <div className="text-xs text-gray-300">Students</div>
                </div>
                <div className="text-center">
                  <Star className="w-6 h-6 mx-auto mb-2 text-[#FF8A3D]" />
                  <div className="font-semibold text-sm">{course.rating}/5</div>
                  <div className="text-xs text-gray-300">Rating</div>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={handleStartLearning}
                className="bg-[#FF8A3D] text-white px-6 py-3 rounded-lg font-bold text-lg hover:bg-[#FF6A3D] transition-colors flex items-center space-x-3 w-full sm:w-auto justify-center"
              >
                <Play className="w-5 h-5" />
                <span>Start Learning Now</span>
              </button>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={course.image}
                  alt={course.title}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                
                {/* Floating Stats */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-4 h-4 text-[#FF8A3D]" />
                    <span className="text-sm font-medium text-gray-900">Industry Ready</span>
                  </div>
                </div>
                
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-[#813588]" />
                    <span className="text-sm font-medium text-gray-900">Job Focused</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div className="bg-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={handleBack}
            className="flex items-center space-x-2 text-[#813588] hover:text-[#813588]/80 transition-colors bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-lg"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to All Programs</span>
          </button>
        </div>
      </div>

      {/* Course Content */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Skills */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Skills You'll Master</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {course.skills.map((skill, index) => (
                    <div key={index} className="bg-gradient-to-br from-[#F7F5FA] to-white border border-[#813588]/20 rounded-lg p-3 text-center hover:shadow-md transition-all">
                      <div className="font-semibold text-[#813588] text-sm">{skill}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modules */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Curriculum</h2>
                <div className="space-y-4">
                  {course.modules.map((module, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all hover:border-[#813588]/30">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#813588] to-[#813588]/80 text-white rounded-xl flex items-center justify-center font-bold text-lg flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-2">
                            <h3 className="font-bold text-gray-900 text-lg">{module.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span className="flex items-center space-x-1">
                                <Calendar className="w-4 h-4" />
                                <span>{module.weeks}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Video className="w-4 h-4" />
                                <span>{module.sessions} sessions</span>
                              </span>
                            </div>
                          </div>
                          <p className="text-gray-600">{module.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">


              {/* Pricing Card */}
              <div className="bg-white border-2 border-[#813588] rounded-xl p-6 shadow-lg">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-[#813588] mb-2">Free</div>
                  <p className="text-gray-600">Start your journey today</p>
                </div>
                <button
                  onClick={handleStartLearning}
                  className="w-full bg-[#813588] text-white py-3 rounded-lg font-medium hover:bg-[#813588]/90 transition-colors flex items-center justify-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>Start Learning Now</span>
                </button>
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-600">No credit card required</p>
                </div>
              </div>

              {/* What's Included */}
              <div className="bg-gradient-to-br from-[#F7F5FA] to-white rounded-xl p-6 border border-[#813588]/10">
                <h3 className="text-xl font-bold text-gray-900 mb-4">What's Included</h3>
                <div className="space-y-3">
                  {course.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-gray-900">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Stats */}
              <div className="bg-gradient-to-br from-[#813588]/5 to-[#FF8A3D]/5 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Course Stats</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Instructor</span>
                    <span className="font-semibold text-gray-900">{course.instructor}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Category</span>
                    <span className="font-semibold text-gray-900">{course.category}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-semibold text-gray-900">{course.duration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Certificate</span>
                    <span className="font-semibold text-gray-900">Included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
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
              
              <button 
                onClick={() => navigate('/student/programs')}
                className="bg-white text-[#813588] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
              >
                🚀 Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;