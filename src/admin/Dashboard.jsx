import { useState } from 'react';
import { useAuth } from '../auth/useAuth';
import { Users, BookOpen, Briefcase, CreditCard, CheckCircle, XCircle } from 'lucide-react';

const AdminDashboard = () => {
  // Mock profile for direct access
  const profile = {
    name: 'Demo Admin'
  };
  const [activeTab, setActiveTab] = useState('overview');

  const mockData = {
    stats: {
      totalStudents: 156,
      paidUsers: 43,
      activeSkills: 8,
      pendingInternships: 5
    },
    pendingPayments: [
      { id: 1, studentName: 'John Doe', plan: 'pro', amount: 999, paymentId: 'pay_123' },
      { id: 2, studentName: 'Jane Smith', plan: 'premium', amount: 1499, paymentId: 'pay_456' }
    ],
    pendingTasks: [
      { id: 1, studentName: 'Alice Johnson', task: 'React Component Task', skill: 'React Development' },
      { id: 2, studentName: 'Bob Wilson', task: 'API Integration', skill: 'Node.js Backend' }
    ],
    pendingInternships: [
      { id: 1, company: 'TechCorp', role: 'Frontend Developer', skills: ['React', 'JavaScript'] },
      { id: 2, company: 'StartupXYZ', role: 'Full Stack Intern', skills: ['Node.js', 'MongoDB'] }
    ]
  };

  const handlePaymentVerification = (paymentId, approve) => {
    // In real app, update Firebase
    alert(`Payment ${approve ? 'approved' : 'rejected'} - Student plan will be updated`);
  };

  const handleTaskReview = (taskId, approve) => {
    // In real app, update Firebase
    alert(`Task ${approve ? 'approved' : 'needs rework'}`);
  };

  const handleInternshipApproval = (internshipId, approve) => {
    // In real app, update Firebase
    alert(`Internship ${approve ? 'approved' : 'rejected'}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-jet-black">Internzo Admin</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Hi, {profile?.name}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Students</p>
                <p className="text-2xl font-bold text-jet-black">{mockData.stats.totalStudents}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <CreditCard className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Paid Users</p>
                <p className="text-2xl font-bold text-jet-black">{mockData.stats.paidUsers}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-rapido-yellow" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Active Skills</p>
                <p className="text-2xl font-bold text-jet-black">{mockData.stats.activeSkills}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <Briefcase className="h-8 w-8 text-purple-500" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Pending Internships</p>
                <p className="text-2xl font-bold text-jet-black">{mockData.stats.pendingInternships}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { id: 'payments', label: 'Payment Verification' },
                { id: 'tasks', label: 'Task Reviews' },
                { id: 'internships', label: 'Internship Approvals' },
                { id: 'skills', label: 'Manage Skills' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-rapido-yellow text-jet-black'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Payment Verification */}
            {activeTab === 'payments' && (
              <div>
                <h3 className="text-lg font-semibold text-jet-black mb-4">Pending Payment Verifications</h3>
                <div className="space-y-4">
                  {mockData.pendingPayments.map((payment) => (
                    <div key={payment.id} className="border rounded-lg p-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium text-jet-black">{payment.studentName}</h4>
                        <p className="text-gray-600 text-sm">
                          {payment.plan.toUpperCase()} Plan - ₹{payment.amount}
                        </p>
                        <p className="text-gray-500 text-xs">Payment ID: {payment.paymentId}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handlePaymentVerification(payment.id, true)}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </button>
                        <button
                          onClick={() => handlePaymentVerification(payment.id, false)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Task Reviews */}
            {activeTab === 'tasks' && (
              <div>
                <h3 className="text-lg font-semibold text-jet-black mb-4">Pending Task Reviews</h3>
                <div className="space-y-4">
                  {mockData.pendingTasks.map((task) => (
                    <div key={task.id} className="border rounded-lg p-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium text-jet-black">{task.studentName}</h4>
                        <p className="text-gray-600 text-sm">{task.task}</p>
                        <p className="text-gray-500 text-xs">Skill: {task.skill}</p>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleTaskReview(task.id, true)}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </button>
                        <button
                          onClick={() => handleTaskReview(task.id, false)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Rework
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Internship Approvals */}
            {activeTab === 'internships' && (
              <div>
                <h3 className="text-lg font-semibold text-jet-black mb-4">Pending Internship Approvals</h3>
                <div className="space-y-4">
                  {mockData.pendingInternships.map((internship) => (
                    <div key={internship.id} className="border rounded-lg p-4 flex justify-between items-center">
                      <div>
                        <h4 className="font-medium text-jet-black">{internship.company}</h4>
                        <p className="text-gray-600 text-sm">{internship.role}</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {internship.skills.map((skill) => (
                            <span key={skill} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleInternshipApproval(internship.id, true)}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </button>
                        <button
                          onClick={() => handleInternshipApproval(internship.id, false)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Skills Management */}
            {activeTab === 'skills' && (
              <div>
                <h3 className="text-lg font-semibold text-jet-black mb-4">Manage Skills</h3>
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h4 className="font-medium text-jet-black mb-2">Skills Management</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Add, edit, and manage skills, weeks, tasks, and projects
                  </p>
                  <button className="bg-rapido-yellow hover:bg-primary-600 text-jet-black px-6 py-2 rounded-lg font-medium">
                    Manage Skills
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;