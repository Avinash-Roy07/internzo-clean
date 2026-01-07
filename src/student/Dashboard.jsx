import { useState, useEffect } from 'react';
import { PlanBadge, ProgressBar } from '../components/SharedComponents';
import { hasAccess } from '../utils/planAccess';
import { BookOpen, Award, Briefcase, TrendingUp, Clock, CheckCircle, Lock, Play, FileText, Target, Zap, Calendar, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
  const [profile, setProfile] = useState({
    name: 'Demo Student',
    plan: 'free'
  });
  
  const [stats, setStats] = useState({
    skillsEnrolled: 3,
    tasksCompleted: 8,
    projectsCompleted: 2,
    certificates: 1,
    studyHours: 24,
    streak: 7
  });

  const [activeSkills, setActiveSkills] = useState([
    { 
      id: 1, 
      title: 'React Development', 
      progress: 75, 
      totalWeeks: 8, 
      currentWeek: 6,
      nextTask: 'Build Shopping Cart Component',
      difficulty: 'Intermediate',
      enrolled: true,
      lastActivity: '2 hours ago',
      status: 'active'
    },
    { 
      id: 2, 
      title: 'Node.js Backend', 
      progress: 45, 
      totalWeeks: 6, 
      currentWeek: 3,
      nextTask: 'Create REST API with Express',
      difficulty: 'Advanced',
      enrolled: true,
      lastActivity: '1 day ago',
      status: 'active'
    },
    { 
      id: 3, 
      title: 'Python Data Science', 
      progress: 0, 
      totalWeeks: 10, 
      currentWeek: 1,
      nextTask: 'Data Analysis with Pandas',
      difficulty: 'Beginner',
      enrolled: false,
      lastActivity: 'Not started',
      status: 'locked'
    }
  ]);

  const [recentActivities, setRecentActivities] = useState([
    { id: 1, type: 'task', title: 'Completed React Hooks Task', time: '2 hours ago', status: 'completed' },
    { id: 2, type: 'project', title: 'Submitted E-commerce Project', time: '1 day ago', status: 'pending' },
    { id: 3, type: 'certificate', title: 'Earned JavaScript Certificate', time: '3 days ago', status: 'completed' },
    { id: 4, type: 'task', title: 'Started API Integration Task', time: '5 days ago', status: 'in-progress' }
  ]);

  const [upcomingDeadlines, setUpcomingDeadlines] = useState([
    { id: 1, title: 'React Portfolio Project', dueDate: '2024-01-15', priority: 'high', daysLeft: 3 },
    { id: 2, title: 'Node.js Authentication Task', dueDate: '2024-01-18', priority: 'medium', daysLeft: 6 },
    { id: 3, title: 'Database Design Assignment', dueDate: '2024-01-22', priority: 'low', daysLeft: 10 }
  ]);

  // Real-time updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSkills(prev => prev.map(skill => ({
        ...skill,
        progress: skill.enrolled ? Math.min(skill.progress + Math.random() * 0.5, 100) : skill.progress
      })));
      
      setStats(prev => ({
        ...prev,
        studyHours: prev.studyHours + Math.random() * 0.02,
        tasksCompleted: Math.floor(prev.studyHours / 3)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'in-progress': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Enhanced Header */}
      <div className="bg-white shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="bg-rapido-yellow p-3 rounded-xl">
                <BookOpen className="h-8 w-8 text-jet-black" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-jet-black">Internzo</h1>
                <p className="text-gray-600">Learning Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-orange-500" />
                <span className="text-sm font-medium text-gray-700">{stats.streak} day streak</span>
              </div>
              <PlanBadge plan={profile?.plan} />
              <div className="text-right">
                <p className="text-sm text-gray-600">Welcome back,</p>
                <p className="font-semibold text-jet-black">{profile?.name}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Welcome Section */}
        <div className="bg-gradient-to-r from-rapido-yellow via-primary-500 to-orange-400 rounded-3xl p-8 mb-8 text-jet-black relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl font-bold mb-3">Ready to level up, {profile?.name}?</h2>
            <p className="text-xl opacity-90 mb-6">You're making great progress! Keep the momentum going.</p>
            
            <div className="flex items-center space-x-6 mb-6">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span className="font-medium">{Math.floor(stats.studyHours)}h studied</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span className="font-medium">{stats.tasksCompleted} tasks completed</span>
              </div>
            </div>
            
            {profile?.plan === 'free' && (
              <Link 
                to="/student/upgrade"
                className="bg-jet-black text-rapido-yellow px-8 py-4 rounded-xl font-bold hover:bg-gray-800 transition-all duration-300 inline-flex items-center space-x-2 shadow-lg"
              >
                <Award className="h-5 w-5" />
                <span>Upgrade to Pro - Unlock Everything</span>
              </Link>
            )}
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-blue-100 p-3 rounded-xl">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Skills Enrolled</p>
                  <p className="text-3xl font-bold text-jet-black">{stats.skillsEnrolled}</p>
                </div>
              </div>
              <div className="text-green-500 text-sm font-medium">+2 this week</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-green-100 p-3 rounded-xl">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Tasks Completed</p>
                  <p className="text-3xl font-bold text-jet-black">{Math.floor(stats.tasksCompleted)}</p>
                </div>
              </div>
              <div className="text-green-500 text-sm font-medium">+3 today</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-yellow-100 p-3 rounded-xl">
                  <Award className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Certificates</p>
                  <p className="text-3xl font-bold text-jet-black">{stats.certificates}</p>
                </div>
              </div>
              <div className="text-blue-500 text-sm font-medium">1 pending</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-purple-100 p-3 rounded-xl">
                  <Briefcase className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Internship Ready</p>
                  <p className="text-3xl font-bold text-jet-black">
                    {hasAccess(profile?.plan, 'premium') ? 'Yes' : 'Soon'}
                  </p>
                </div>
              </div>
              {!hasAccess(profile?.plan, 'premium') && (
                <Lock className="h-5 w-5 text-gray-400" />
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Enhanced Skills Progress */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-jet-black">Active Skills</h3>
                <Link to="/student/skills" className="text-primary-600 hover:text-primary-700 font-medium">
                  View All →
                </Link>
              </div>
              
              <div className="space-y-6">
                {activeSkills.map((skill) => (
                  <div key={skill.id} className="border-2 border-gray-100 rounded-xl p-6 hover:border-primary-200 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-xl font-bold text-jet-black">{skill.title}</h4>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(skill.difficulty)}`}>
                            {skill.difficulty}
                          </span>
                          {skill.status === 'locked' && <Lock className="h-4 w-4 text-gray-400" />}
                        </div>
                        <p className="text-gray-600 mb-3">Next: {skill.nextTask}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span>Week {skill.currentWeek} of {skill.totalWeeks}</span>
                          <span>•</span>
                          <span>{skill.lastActivity}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary-600 mb-1">
                          {Math.floor(skill.progress)}%
                        </div>
                        {skill.enrolled && (
                          <button className="bg-primary-100 hover:bg-primary-200 text-primary-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center space-x-1">
                            <Play className="h-4 w-4" />
                            <span>Continue</span>
                          </button>
                        )}
                      </div>
                    </div>
                    <ProgressBar progress={skill.progress} total={100} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-jet-black mb-4 flex items-center">
                <Bell className="h-5 w-5 mr-2" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(activity.status).split(' ')[1]}`}></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-jet-black">{activity.title}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-jet-black mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Deadlines
              </h3>
              <div className="space-y-3">
                {upcomingDeadlines.map((deadline) => (
                  <div key={deadline.id} className={`p-4 rounded-lg border-l-4 ${getPriorityColor(deadline.priority)}`}>
                    <p className="font-medium text-jet-black text-sm">{deadline.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{deadline.daysLeft} days left</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-jet-black mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link 
                  to="/student/tasks"
                  className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 p-4 rounded-lg flex items-center space-x-3 transition-colors"
                >
                  <FileText className="h-5 w-5" />
                  <span className="font-medium">View Pending Tasks</span>
                </Link>
                <Link 
                  to="/student/projects"
                  className="w-full bg-green-50 hover:bg-green-100 text-green-700 p-4 rounded-lg flex items-center space-x-3 transition-colors"
                >
                  <Target className="h-5 w-5" />
                  <span className="font-medium">Submit Project</span>
                </Link>
                <Link 
                  to="/student/internships"
                  className="w-full bg-purple-50 hover:bg-purple-100 text-purple-700 p-4 rounded-lg flex items-center space-x-3 transition-colors relative"
                >
                  <Briefcase className="h-5 w-5" />
                  <span className="font-medium">Browse Internships</span>
                  {!hasAccess(profile?.plan, 'premium') && (
                    <Lock className="h-4 w-4 text-gray-400" />
                  )}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;