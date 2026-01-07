import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { realAuth } from '../services/realAuth';
import { BookOpen, Code, Database, Smartphone, Cloud, BarChart3, Star, CheckCircle, Lock, ArrowRight, Trophy, Users, Clock, Target, Award, Zap, Play, Calendar, TestTube } from 'lucide-react';

const CourseSelection = () => {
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

  const courses = [
    {
      id: 'frontend',
      title: 'Web Development',
      icon: Code,
      description: 'React, JavaScript, TypeScript - High demand at Google, Meta, Netflix',
      weeks: 16,
      tests: 16,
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
    const selectedCourse = courses.find(course => course.id === courseId);
    localStorage.setItem('selectedCourse', JSON.stringify(selectedCourse));
    navigate('/student/course-dashboard');
  };

  const handleUpgrade = () => {
    navigate('/student/program-selection');
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-[#813588] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-2xl font-bold">
                🎓 Internzo
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm font-medium">
                Free Plan
              </span>
              <button
                onClick={handleUpgrade}
                className="px-6 py-2 bg-[#FF8A3D] text-white rounded-lg font-medium hover:bg-[#FF6A3D] transition-colors"
              >
                ⚡ Upgrade
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-[#FF8A3D] rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-white">{user?.name?.charAt(0) || 'U'}</span>
                </div>
                <div>
                  <span className="text-sm font-medium">{user?.name || 'Student'}</span>
                  <p className="text-xs text-gray-200">Free Member</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Premium Hero Section */}
      <div className="bg-gradient-to-br from-[#813588] to-[#813588] text-white py-20 relative overflow-hidden">
        {/* Background Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path fill="rgba(255,255,255,0.1)" d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Side - Visual Storytelling */}
            <div className="relative flex justify-center">
              {/* Main Student Figure */}
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-b from-white/20 to-white/10 rounded-full flex items-center justify-center relative backdrop-blur-sm border border-white/20">
                  <div className="text-8xl animate-bounce">🙌</div>
                </div>
                
                {/* Floating Icons Around Student */}
                <div className="absolute -top-8 -left-8 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg animate-pulse">
                  <span className="text-2xl">&lt;/&gt;</span>
                </div>
                
                <div className="absolute -top-4 -right-12 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg animate-pulse delay-300">
                  <span className="text-2xl">🏆</span>
                </div>
                
                <div className="absolute top-1/3 -left-16 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg animate-pulse delay-500">
                  <span className="text-2xl">📊</span>
                </div>
                
                <div className="absolute top-1/3 -right-16 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg animate-pulse delay-700">
                  <span className="text-2xl">💼</span>
                </div>
                
                <div className="absolute -bottom-8 -left-12 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg animate-pulse delay-1000">
                  <span className="text-2xl">⚛️</span>
                </div>
                
                <div className="absolute -bottom-4 -right-8 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg animate-pulse delay-1200">
                  <span className="text-2xl">📜</span>
                </div>
              </div>
              
              {/* Floating Stat Cards */}
              <div className="absolute -top-4 left-8 bg-white/95 backdrop-blur-sm text-[#1F2937] p-4 rounded-xl shadow-xl transform rotate-3">
                <div className="text-sm font-bold text-[#FF8A3D]">96% Placement</div>
                <div className="text-xs text-[#6B7280]">Internship Success</div>
              </div>
              
              <div className="absolute top-1/2 -right-8 bg-white/95 backdrop-blur-sm text-[#1F2937] p-4 rounded-xl shadow-xl transform -rotate-6">
                <div className="text-sm font-bold text-[#FF8A3D]">50+ Projects</div>
                <div className="text-xs text-[#6B7280]">Industry Ready</div>
              </div>
              
              <div className="absolute -bottom-8 left-16 bg-white/95 backdrop-blur-sm text-[#1F2937] p-4 rounded-xl shadow-xl transform rotate-6">
                <div className="text-sm font-bold text-[#FF8A3D]">Certified</div>
                <div className="text-xs text-[#6B7280]">by Internzo</div>
              </div>
            </div>
            
            {/* Right Side - Content Card */}
            <div className="relative">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/20">
                <div className="space-y-6">
                  {/* Headline */}
                  <div>
                    <h1 className="text-4xl lg:text-5xl font-bold text-[#1F2937] leading-tight mb-4">
                      Build Skills. Get Internships. <span className="text-[#813588]">Launch Your Career.</span>
                    </h1>
                    <p className="text-lg text-[#6B7280] leading-relaxed">
                      Learn industry-ready skills with structured programs, real projects, weekly evaluations, and certifications.
                    </p>
                  </div>
                  
                  {/* Feature List */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-[#FF8A3D] rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">🎓</span>
                      </div>
                      <span className="text-[#1F2937] font-medium">Structured weekly learning paths</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-[#FF8A3D] rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">🧪</span>
                      </div>
                      <span className="text-[#1F2937] font-medium">Real-world internship projects</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-[#FF8A3D] rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">📊</span>
                      </div>
                      <span className="text-[#1F2937] font-medium">Progress tracking & exams</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-[#FF8A3D] rounded-full flex items-center justify-center">
                        <span className="text-white text-sm">🏆</span>
                      </div>
                      <span className="text-[#1F2937] font-medium">Industry-recognized certificates</span>
                    </div>
                  </div>
                  
                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <button className="bg-gradient-to-r from-[#FF8A3D] to-[#FF6A3D] text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-[#FF6A3D] hover:to-[#FF8A3D] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[#FF8A3D]/30">
                      Explore Programs
                    </button>
                    <button className="border-2 border-[#813588] text-[#813588] px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#813588] hover:text-white transition-all duration-300">
                      View Dashboard Demo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of the sections remain the same... */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Explore Learning Programs Section */}
        <div className="mb-16">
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
                const IconComponent = course.icon;
                const badges = ['Most Popular', 'Career Track', 'High Demand', 'Creative Track', 'Industry Ready', 'Beginner Friendly'];
                const categories = ['Career Track', 'Skill Program', 'Internship Prep', 'Creative Track', 'Backend Track', 'Cloud Track'];
                
                return (
                  <div key={course.id} className="flex-shrink-0 w-80 bg-gradient-to-br from-white via-[#F7F5FA] to-white rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-[#813588]/20" style={{boxShadow: '0 25px 50px -12px rgba(129, 53, 136, 0.25), 0 0 0 1px rgba(129, 53, 136, 0.05)'}}>
                    {/* Card Image Area */}
                    <div className="h-48 bg-gradient-to-br from-[#F7F5FA] to-[#813588]/10 relative overflow-hidden">
                      {/* Real Course Images */}
                      {course.id === 'frontend' && (
                        <img 
                          src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=300&fit=crop&crop=center" 
                          alt="Frontend Development" 
                          className="w-full h-full object-cover"
                        />
                      )}
                      {course.id === 'backend' && (
                        <img 
                          src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop&crop=center" 
                          alt="Backend Development" 
                          className="w-full h-full object-cover"
                        />
                      )}
                      {course.id === 'fullstack' && (
                        <img 
                          src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop&crop=center" 
                          alt="Full Stack Development" 
                          className="w-full h-full object-cover"
                        />
                      )}
                      {course.id === 'datascience' && (
                        <img 
                          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&crop=center" 
                          alt="Data Science" 
                          className="w-full h-full object-cover"
                        />
                      )}
                      {course.id === 'mobile' && (
                        <img 
                          src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop&crop=center" 
                          alt="Mobile Development" 
                          className="w-full h-full object-cover"
                        />
                      )}
                      {course.id === 'devops' && (
                        <img 
                          src="https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400&h=300&fit=crop&crop=center" 
                          alt="DevOps" 
                          className="w-full h-full object-cover"
                        />
                      )}
                      
                      {/* Dark overlay for better text readability */}
                      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                      
                      {/* Floating Badge */}
                      <div className="absolute top-3 right-3">
                        <span className="bg-gradient-to-r from-[#813588] to-[#813588] text-white px-3 py-1 rounded-full text-xs font-medium">
                          {badges[index % badges.length]}
                        </span>
                      </div>
                      
                      {/* Learning Visual Elements */}
                      <div className="absolute bottom-4 left-4 bg-white p-2 rounded-lg shadow-md">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-[#FF8A3D] rounded-full"></div>
                          <span className="text-xs text-[#6B7280]">Learning Active</span>
                        </div>
                      </div>
                      
                      <div className="absolute top-4 left-4 bg-white p-2 rounded-lg shadow-md">
                        <span className="text-xs text-[#6B7280]">Week {Math.floor(Math.random() * 16) + 1}/16</span>
                      </div>
                    </div>
                    
                    {/* Card Content */}
                    <div className="p-6 bg-gradient-to-br from-white/90 via-[#F7F5FA]/80 to-white/70 backdrop-blur-sm">
                      {/* Program Category */}
                      <div className="inline-block px-3 py-1 bg-gradient-to-r from-[#813588] to-[#813588] text-white text-xs font-medium rounded-full mb-3">
                        {categories[index % categories.length]}
                      </div>
                      
                      {/* Program Title */}
                      <h3 className="text-xl font-bold text-[#1F2937] mb-3 leading-tight">
                        {course.title}
                      </h3>
                      
                      {/* Description */}
                      <p className="text-[#6B7280] text-sm mb-5 leading-relaxed font-medium">
                        {course.description}
                      </p>
                      
                      {/* Meta Info Row */}
                      <div className="flex items-center justify-between bg-[#F7F5FA] backdrop-blur-sm rounded-lg p-3 mb-5 shadow-sm border border-[#813588]/20">
                        <div className="flex items-center space-x-1 text-[#813588]">
                          <Clock className="w-4 h-4" />
                          <span className="text-xs font-semibold">{course.weeks} Weeks</span>
                        </div>
                        <div className="flex items-center space-x-1 text-[#813588]">
                          <TestTube className="w-4 h-4" />
                          <span className="text-xs font-semibold">{course.tests} Tests</span>
                        </div>
                        <div className="flex items-center space-x-1 text-[#813588]">
                          <Award className="w-4 h-4" />
                          <span className="text-xs font-semibold">Certificate</span>
                        </div>
                      </div>
                      
                      {/* CTA Link */}
                      <button
                        onClick={() => handleCourseSelect(course.id)}
                        className="w-full bg-gradient-to-r from-[#FF8A3D] to-[#FF6A3D] text-white font-bold text-sm py-3 px-4 rounded-lg hover:from-[#FF6A3D] hover:to-[#FF8A3D] transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-2 group shadow-lg hover:shadow-[#FF8A3D]/30"
                      >
                        <span>👉 Start Learning</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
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
        </div>

        {/* Professional Plan Section */}
        <div className="bg-[#F7F5FA] rounded-lg p-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-semibold text-[#1F2937] mb-4">💎 Learning Plans</h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mx-auto">
              Choose the plan that fits your learning goals ✨
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-md transition-all duration-300">
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center justify-center">
                  🆓 Free
                </h3>
                <div className="text-3xl font-bold text-gray-900 mb-1">₹0</div>
                <p className="text-gray-500 text-sm">Get started with basics</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">📚 Access to all courses</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">📅 24 weeks of content</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">📝 Weekly assessments</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">🏆 Basic certificates</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Lock className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-400">❌ No projects</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Lock className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-400">❌ No career support</span>
                </li>
              </ul>
              <div className="text-center">
                <span className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium">
                  Current Plan
                </span>
              </div>
            </div>

            {/* Premium Plan */}
            <div className="bg-white border-2 border-[#813588] rounded-lg p-8 relative hover:shadow-lg hover:shadow-[#813588]/20 transition-all duration-300">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-[#813588] text-white px-4 py-2 rounded-full text-xs font-bold">
                  ⭐ Recommended
                </span>
              </div>
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-[#1F2937] mb-2 flex items-center justify-center">
                  👑 Premium
                </h3>
                <div className="text-3xl font-bold text-[#813588] mb-1">
                  ₹999<span className="text-lg font-normal text-[#6B7280]">/month</span>
                </div>
                <p className="text-[#6B7280] text-sm">Complete learning experience</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">✅ Everything in Free</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">🏅 Industry certificates</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">🛠️ Hands-on projects</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">💼 Career guidance</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">🚀 Priority support</span>
                </li>
                <li className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-sm">💼 Job placement assistance</span>
                </li>
              </ul>
              <button
                onClick={handleUpgrade}
                className="w-full bg-[#FF8A3D] text-white py-3 rounded-lg font-medium hover:bg-[#FF6A3D] transition-colors"
              >
                ⚡ Upgrade to Premium
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseSelection;