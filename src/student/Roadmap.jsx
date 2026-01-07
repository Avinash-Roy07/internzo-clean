import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Clock, 
  CheckCircle, 
  Lock, 
  Play, 
  Star,
  Target,
  BookOpen,
  Code
} from 'lucide-react';

const Roadmap = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedModule, setSelectedModule] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('internzo_current_user'));
    if (userData) {
      setCurrentUser(userData);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const roadmapModules = [
    {
      id: 1,
      title: 'HTML Basics',
      duration: '7 Days',
      progress: 70,
      status: 'in-progress',
      unlocked: true,
      description: 'Learn the fundamentals of HTML structure and semantic elements',
      objectives: ['HTML document structure', 'Semantic HTML elements', 'Forms and inputs', 'Accessibility basics'],
      tasks: [
        { id: 1, title: 'Create basic HTML page', status: 'approved' },
        { id: 2, title: 'Build a contact form', status: 'pending' },
        { id: 3, title: 'Semantic HTML structure', status: 'assigned' }
      ]
    },
    {
      id: 2,
      title: 'CSS Fundamentals',
      duration: '10 Days',
      progress: 45,
      status: 'in-progress',
      unlocked: true,
      description: 'Master CSS styling, layouts, and responsive design',
      objectives: ['CSS selectors and properties', 'Flexbox and Grid', 'Responsive design', 'CSS animations'],
      tasks: [
        { id: 4, title: 'CSS Flexbox layout', status: 'submitted' },
        { id: 5, title: 'Responsive design task', status: 'assigned' }
      ]
    },
    {
      id: 3,
      title: 'JavaScript Basics',
      duration: '14 Days',
      progress: 0,
      status: 'locked',
      unlocked: false,
      description: 'Learn JavaScript fundamentals and DOM manipulation',
      objectives: ['Variables and functions', 'DOM manipulation', 'Event handling', 'ES6 features']
    },
    {
      id: 4,
      title: 'Mini Project',
      duration: '21 Days',
      progress: 0,
      status: 'locked',
      unlocked: false,
      description: 'Build a complete web application using HTML, CSS, and JavaScript'
    },
    {
      id: 5,
      title: 'Internship Track',
      duration: '30 Days',
      progress: 0,
      status: 'locked',
      unlocked: false,
      description: 'Prepare for real internship applications and interviews'
    }
  ];

  const handleModuleClick = (module) => {
    if (!module.unlocked) {
      alert('🔒 This module is available in Pro plan. Upgrade to continue!');
      return;
    }
    setSelectedModule(module);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100';
      case 'submitted': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'assigned': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (selectedModule) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedModule(null)}
                className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Roadmap</span>
              </button>
              <div className="bg-rapido-yellow px-4 py-2 rounded-full text-xl font-bold text-jet-black" style={{fontFamily: 'Poppins, sans-serif'}}>
                Internzo
              </div>
            </div>
          </div>
        </div>

        {/* Module Details */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2" style={{fontFamily: 'Poppins, sans-serif'}}>
                  {selectedModule.title}
                </h1>
                <div className="flex items-center space-x-4 text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{selectedModule.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Target className="h-4 w-4" />
                    <span>{selectedModule.progress}% Complete</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                  {selectedModule.progress}%
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-8 text-lg">{selectedModule.description}</p>

            {/* Learning Objectives */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                Learning Objectives
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {selectedModule.objectives?.map((objective, index) => (
                  <div key={index} className="flex items-center space-x-2 p-3 bg-indigo-50 rounded-lg">
                    <CheckCircle className="h-4 w-4 text-indigo-500" />
                    <span className="text-gray-700">{objective}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tasks */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Code className="h-5 w-5 mr-2" />
                Module Tasks
              </h2>
              <div className="space-y-4">
                {selectedModule.tasks?.map((task) => (
                  <div key={task.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 mb-1">{task.title}</h3>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                          {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                        </span>
                      </div>
                      <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                        {task.status === 'assigned' ? 'Start Task' : 'View Task'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800" style={{fontFamily: 'Poppins, sans-serif'}}>
                🛣️ Your Learning Roadmap
              </h1>
              <p className="text-gray-600 mt-1">Step-by-step internship preparation</p>
            </div>
            <button
              onClick={() => navigate('/student')}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>

      {/* Roadmap Timeline */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {roadmapModules.map((module, index) => (
            <div key={module.id} className="relative">
              {/* Timeline Line */}
              {index < roadmapModules.length - 1 && (
                <div className="absolute left-6 top-20 w-0.5 h-16 bg-gray-300 hidden md:block"></div>
              )}
              
              {/* Module Card */}
              <div 
                className={`relative bg-white rounded-2xl shadow-lg p-6 cursor-pointer transition-all hover:shadow-xl ${
                  !module.unlocked ? 'opacity-75' : ''
                }`}
                onClick={() => handleModuleClick(module)}
              >
                {!module.unlocked && (
                  <div className="absolute inset-0 bg-gray-100/50 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <div className="text-center">
                      <Lock className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600 font-medium">Premium Feature</p>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('/student/program-selection');
                        }}
                        className="bg-rapido-yellow hover:bg-yellow-400 text-jet-black px-4 py-2 rounded-full font-semibold mt-2 transition-colors"
                      >
                        Upgrade to Unlock
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-start space-x-6">
                  {/* Progress Circle */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                    module.status === 'completed' ? 'bg-green-500' :
                    module.status === 'in-progress' ? 'bg-indigo-500' : 'bg-gray-400'
                  }`}>
                    {module.status === 'completed' ? <CheckCircle className="h-6 w-6" /> : index + 1}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h2 className="text-xl font-bold text-gray-800">{module.title}</h2>
                      <div className="flex items-center space-x-2 text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm">{module.duration}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{module.description}</p>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-700">Progress</span>
                        <span className="text-sm font-semibold text-gray-600">{module.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${module.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Action Button */}
                    {module.unlocked && (
                      <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors">
                        <Play className="h-4 w-4" />
                        <span>View Tasks</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upgrade CTA */}
        <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">🚀 Ready for More?</h2>
          <p className="text-indigo-100 mb-6">Unlock JavaScript, Projects, and Internship Track with Pro plan</p>
          <button 
            onClick={() => navigate('/student/program-selection')}
            className="bg-rapido-yellow hover:bg-yellow-400 text-jet-black px-8 py-3 rounded-full font-bold flex items-center space-x-2 mx-auto transition-colors"
          >
            <Star className="h-5 w-5" />
            <span>Upgrade to Pro</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;