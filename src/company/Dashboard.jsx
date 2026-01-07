import { useState } from 'react';
import { useAuth } from '../auth/useAuth';
import { Building, Users, Briefcase, Plus } from 'lucide-react';

const CompanyDashboard = () => {
  // Mock profile for direct access
  const profile = {
    name: 'Demo Company'
  };
  const [showPostForm, setShowPostForm] = useState(false);
  const [internshipData, setInternshipData] = useState({
    role: '',
    skills: '',
    duration: '',
    type: 'remote',
    paid: true,
    description: ''
  });

  const mockInternships = [
    {
      id: 1,
      role: 'Frontend Developer Intern',
      skills: ['React', 'JavaScript'],
      duration: '3 months',
      status: 'approved',
      applicants: 12
    },
    {
      id: 2,
      role: 'Backend Developer Intern',
      skills: ['Node.js', 'MongoDB'],
      duration: '6 months',
      status: 'pending',
      applicants: 0
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real app, save to Firebase
    alert('Internship posted! Admin will review and approve.');
    setShowPostForm(false);
    setInternshipData({
      role: '',
      skills: '',
      duration: '',
      type: 'remote',
      paid: true,
      description: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-jet-black">Internzo Company</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-700">Hi, {profile?.name}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 mb-8 text-white">
          <h2 className="text-3xl font-bold mb-2">Find Verified Talent</h2>
          <p className="text-lg opacity-90">Connect with skill-verified students ready for internships</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <Briefcase className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Active Internships</p>
                <p className="text-2xl font-bold text-jet-black">2</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Applicants</p>
                <p className="text-2xl font-bold text-jet-black">12</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center">
              <Building className="h-8 w-8 text-rapido-yellow" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Company Status</p>
                <p className="text-2xl font-bold text-jet-black">Verified</p>
              </div>
            </div>
          </div>
        </div>

        {/* Post New Internship */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-jet-black">Internship Opportunities</h3>
            <button
              onClick={() => setShowPostForm(!showPostForm)}
              className="bg-rapido-yellow hover:bg-primary-600 text-jet-black px-4 py-2 rounded-lg font-medium flex items-center"
            >
              <Plus className="h-4 w-4 mr-2" />
              Post New Internship
            </button>
          </div>

          {showPostForm && (
            <form onSubmit={handleSubmit} className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-jet-black mb-2">
                    Role Title
                  </label>
                  <input
                    type="text"
                    value={internshipData.role}
                    onChange={(e) => setInternshipData({...internshipData, role: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-jet-black mb-2">
                    Required Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    value={internshipData.skills}
                    onChange={(e) => setInternshipData({...internshipData, skills: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="React, Node.js, MongoDB"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-jet-black mb-2">
                    Duration
                  </label>
                  <select
                    value={internshipData.duration}
                    onChange={(e) => setInternshipData({...internshipData, duration: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    required
                  >
                    <option value="">Select Duration</option>
                    <option value="1 month">1 Month</option>
                    <option value="3 months">3 Months</option>
                    <option value="6 months">6 Months</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-jet-black mb-2">
                    Type
                  </label>
                  <select
                    value={internshipData.type}
                    onChange={(e) => setInternshipData({...internshipData, type: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="remote">Remote</option>
                    <option value="onsite">On-site</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-jet-black mb-2">
                  Description
                </label>
                <textarea
                  value={internshipData.description}
                  onChange={(e) => setInternshipData({...internshipData, description: e.target.value})}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="Describe the internship role and responsibilities..."
                  required
                />
              </div>

              <div className="flex items-center mt-6">
                <input
                  type="checkbox"
                  checked={internshipData.paid}
                  onChange={(e) => setInternshipData({...internshipData, paid: e.target.checked})}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label className="ml-2 text-sm text-gray-700">
                  This is a paid internship
                </label>
              </div>

              <div className="flex justify-end mt-6 space-x-4">
                <button
                  type="button"
                  onClick={() => setShowPostForm(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-rapido-yellow hover:bg-primary-600 text-jet-black rounded-lg font-medium"
                >
                  Post Internship
                </button>
              </div>
            </form>
          )}

          {/* Existing Internships */}
          <div className="space-y-4">
            {mockInternships.map((internship) => (
              <div key={internship.id} className="border rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-jet-black mb-2">{internship.role}</h4>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {internship.skills.map((skill) => (
                        <span key={skill} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm">Duration: {internship.duration}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      internship.status === 'approved' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {internship.status}
                    </span>
                    <p className="text-gray-600 text-sm mt-2">{internship.applicants} applicants</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;