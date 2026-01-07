import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Clock, 
  CheckCircle, 
  Lock, 
  Upload,
  Link as LinkIcon,
  FileText,
  Star,
  AlertCircle,
  Calendar,
  Code,
  Filter
} from 'lucide-react';

const Tasks = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [submissionData, setSubmissionData] = useState({ type: 'link', content: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('internzo_current_user'));
    if (userData) {
      setCurrentUser(userData);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const allTasks = [
    {
      id: 1,
      title: 'Create basic HTML page',
      skill: 'HTML',
      status: 'approved',
      dueDate: '2024-01-15',
      description: 'Create a basic HTML page with proper document structure, headings, paragraphs, and a simple navigation menu.',
      instructions: [
        'Use semantic HTML elements',
        'Include proper DOCTYPE and meta tags',
        'Add at least 3 sections with different content',
        'Ensure proper heading hierarchy (h1, h2, h3)'
      ],
      submissionType: 'link',
      unlocked: true,
      feedback: 'Great work! Your HTML structure is clean and semantic.'
    },
    {
      id: 2,
      title: 'CSS Flexbox layout',
      skill: 'CSS',
      status: 'submitted',
      dueDate: '2024-01-20',
      description: 'Build a responsive navigation bar and card layout using CSS Flexbox.',
      instructions: [
        'Create a horizontal navigation bar',
        'Build a card grid layout',
        'Make it responsive for mobile devices',
        'Use flexbox properties effectively'
      ],
      submissionType: 'link',
      unlocked: true
    },
    {
      id: 3,
      title: 'Responsive design task',
      skill: 'CSS',
      status: 'pending',
      dueDate: '2024-01-25',
      description: 'Create a fully responsive webpage that works on desktop, tablet, and mobile.',
      instructions: [
        'Use CSS Grid and Flexbox',
        'Implement mobile-first approach',
        'Add proper breakpoints',
        'Test on different screen sizes'
      ],
      submissionType: 'link',
      unlocked: true
    },
    {
      id: 4,
      title: 'JavaScript DOM manipulation',
      skill: 'JavaScript',
      status: 'locked',
      dueDate: '2024-02-01',
      description: 'Build an interactive webpage using JavaScript DOM manipulation.',
      unlocked: false
    },
    {
      id: 5,
      title: 'React component creation',
      skill: 'React',
      status: 'locked',
      dueDate: '2024-02-10',
      description: 'Create reusable React components with props and state.',
      unlocked: false
    }
  ];

  const filterTasks = (tasks, filter) => {
    switch (filter) {
      case 'pending': return tasks.filter(t => t.status === 'pending' || t.status === 'assigned');
      case 'submitted': return tasks.filter(t => t.status === 'submitted');
      case 'approved': return tasks.filter(t => t.status === 'approved');
      case 'locked': return tasks.filter(t => t.status === 'locked');
      default: return tasks;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100 border-green-200';
      case 'submitted': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'pending': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'assigned': return 'text-gray-600 bg-gray-100 border-gray-200';
      case 'locked': return 'text-gray-400 bg-gray-50 border-gray-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getSkillColor = (skill) => {
    switch (skill) {
      case 'HTML': return 'bg-orange-100 text-orange-700';
      case 'CSS': return 'bg-blue-100 text-blue-700';
      case 'JavaScript': return 'bg-yellow-100 text-yellow-700';
      case 'React': return 'bg-cyan-100 text-cyan-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleTaskClick = (task) => {
    if (!task.unlocked) {
      alert('🔒 This task is available in Pro plan. Upgrade to unlock advanced tasks!');
      return;
    }
    setSelectedTask(task);
  };

  const handleSubmission = () => {
    if (!submissionData.content.trim()) {
      alert('Please provide your submission content');
      return;
    }
    
    // Simulate submission
    alert('✅ Task submitted successfully! Admin will review it soon.');
    setSelectedTask(null);
    setSubmissionData({ type: 'link', content: '' });
  };

  const filteredTasks = filterTasks(allTasks, activeFilter);

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (selectedTask) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setSelectedTask(null)}
                className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Tasks</span>
              </button>
              <div className="bg-rapido-yellow px-4 py-2 rounded-full text-xl font-bold text-jet-black" style={{fontFamily: 'Poppins, sans-serif'}}>
                Internzo
              </div>
            </div>
          </div>
        </div>

        {/* Task Details */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            {/* Task Header */}
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSkillColor(selectedTask.skill)}`}>
                    {selectedTask.skill}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(selectedTask.status)}`}>
                    {selectedTask.status.charAt(0).toUpperCase() + selectedTask.status.slice(1)}
                  </span>
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2" style={{fontFamily: 'Poppins, sans-serif'}}>
                  {selectedTask.title}
                </h1>
                <div className="flex items-center space-x-4 text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Due: {new Date(selectedTask.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-8 text-lg">{selectedTask.description}</p>

            {/* Instructions */}
            <div className="mb-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <Code className="h-5 w-5 mr-2" />
                Instructions
              </h2>
              <div className="bg-indigo-50 rounded-xl p-6">
                <ul className="space-y-3">
                  {selectedTask.instructions?.map((instruction, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-indigo-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700">{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Feedback (if approved) */}
            {selectedTask.status === 'approved' && selectedTask.feedback && (
              <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
                  Admin Feedback
                </h2>
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                  <p className="text-green-800">{selectedTask.feedback}</p>
                </div>
              </div>
            )}

            {/* Submission Section */}
            {selectedTask.status !== 'approved' && (
              <div className="border-t pt-8">
                <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                  <Upload className="h-5 w-5 mr-2" />
                  Submit Your Work
                </h2>

                {selectedTask.status === 'submitted' ? (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
                    <Clock className="h-12 w-12 text-blue-500 mx-auto mb-3" />
                    <h3 className="text-lg font-semibold text-blue-800 mb-2">Waiting for Review</h3>
                    <p className="text-blue-600">Your submission has been sent to admin for review. You'll be notified once it's approved.</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Submission Type */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">Submission Method</label>
                      <div className="flex space-x-4">
                        <button
                          onClick={() => setSubmissionData({...submissionData, type: 'link'})}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-colors ${
                            submissionData.type === 'link' 
                              ? 'border-indigo-500 bg-indigo-50 text-indigo-700' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <LinkIcon className="h-4 w-4" />
                          <span>GitHub Link</span>
                        </button>
                        <button
                          onClick={() => setSubmissionData({...submissionData, type: 'text'})}
                          className={`flex items-center space-x-2 px-4 py-2 rounded-lg border-2 transition-colors ${
                            submissionData.type === 'text' 
                              ? 'border-indigo-500 bg-indigo-50 text-indigo-700' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <FileText className="h-4 w-4" />
                          <span>Text Answer</span>
                        </button>
                      </div>
                    </div>

                    {/* Submission Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {submissionData.type === 'link' ? 'GitHub Repository URL' : 'Your Answer'}
                      </label>
                      {submissionData.type === 'link' ? (
                        <input
                          type="url"
                          value={submissionData.content}
                          onChange={(e) => setSubmissionData({...submissionData, content: e.target.value})}
                          placeholder="https://github.com/username/repository"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      ) : (
                        <textarea
                          value={submissionData.content}
                          onChange={(e) => setSubmissionData({...submissionData, content: e.target.value})}
                          placeholder="Describe your solution and approach..."
                          rows={6}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      onClick={handleSubmission}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors"
                    >
                      <Upload className="h-5 w-5" />
                      <span>Submit Task</span>
                    </button>
                  </div>
                )}
              </div>
            )}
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
                📝 Your Assigned Tasks
              </h1>
              <p className="text-gray-600 mt-1">Complete tasks to build your skills and progress</p>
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

      {/* Filter Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { key: 'all', label: 'All', count: allTasks.length },
              { key: 'pending', label: 'Pending', count: allTasks.filter(t => t.status === 'pending' || t.status === 'assigned').length },
              { key: 'submitted', label: 'Submitted', count: allTasks.filter(t => t.status === 'submitted').length },
              { key: 'approved', label: 'Approved', count: allTasks.filter(t => t.status === 'approved').length },
              { key: 'locked', label: 'Locked 🔒', count: allTasks.filter(t => t.status === 'locked').length }
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                  activeFilter === filter.key
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tasks Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`bg-white rounded-2xl shadow-lg p-6 cursor-pointer transition-all hover:shadow-xl ${
                !task.unlocked ? 'opacity-75 relative' : ''
              }`}
              onClick={() => handleTaskClick(task)}
            >
              {!task.unlocked && (
                <div className="absolute inset-0 bg-gray-100/50 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                  <div className="text-center">
                    <Lock className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600 text-sm font-medium">Pro Feature</p>
                  </div>
                </div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSkillColor(task.skill)}`}>
                    {task.skill}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(task.status)}`}>
                    {task.status === 'assigned' ? 'New' : task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center text-gray-500">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="text-xs">{new Date(task.dueDate).toLocaleDateString()}</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-800 mb-2">{task.title}</h3>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{task.description}</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  {task.status === 'approved' && <CheckCircle className="h-4 w-4 text-green-500" />}
                  {task.status === 'submitted' && <Clock className="h-4 w-4 text-blue-500" />}
                  {task.status === 'pending' && <AlertCircle className="h-4 w-4 text-yellow-500" />}
                  {task.status === 'locked' && <Lock className="h-4 w-4 text-gray-400" />}
                </div>
                
                {task.unlocked && (
                  <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    {task.status === 'approved' ? 'View' : task.status === 'submitted' ? 'Review' : 'Start Task'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Filter className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
            <p className="text-gray-500">Try changing your filter or check back later for new tasks.</p>
          </div>
        )}

        {/* Upgrade CTA */}
        <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">🚀 Want More Challenges?</h2>
          <p className="text-indigo-100 mb-6">Unlock JavaScript tasks, projects, and advanced assignments with Pro plan</p>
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

export default Tasks;