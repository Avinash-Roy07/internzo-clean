import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { realAuth } from '../services/realAuth';
import { Download, ArrowLeft, Award } from 'lucide-react';

const Certificate = () => {
  const [user, setUser] = useState(null);
  const [examScore, setExamScore] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = realAuth.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    
    const passed = localStorage.getItem('examPassed');
    const score = localStorage.getItem('examScore');
    
    if (!passed) {
      navigate('/student/course-dashboard');
      return;
    }
    
    setUser(currentUser);
    setExamScore(score);
  }, [navigate]);

  const generateCertificateId = () => {
    return `INTERNZO-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  };

  const downloadCertificate = () => {
    // In a real app, this would generate and download a PDF
    alert('Certificate download feature would be implemented here');
  };

  if (!user) return <div>Loading...</div>;

  const certificateId = generateCertificateId();
  const completionDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => navigate('/student/course-dashboard')}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Course</span>
            </button>
            <h1 className="text-xl font-bold text-gray-900">Your Certificate</h1>
            <div></div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Message */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Congratulations!</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            You have successfully completed the Frontend Development course and passed the final examination with {examScore}%.
          </p>
        </div>

        {/* Certificate */}
        <div className="bg-white rounded-2xl shadow-2xl border-8 border-gradient-to-r from-yellow-400 to-yellow-500 p-12 mb-8">
          <div className="text-center">
            {/* Header */}
            <div className="mb-8">
              <div className="text-4xl font-bold text-gray-900 mb-2" style={{fontFamily: 'Poppins, sans-serif'}}>
                INTERNZO
              </div>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 mx-auto mb-4"></div>
              <h3 className="text-2xl font-bold text-gray-800">Certificate of Completion</h3>
            </div>

            {/* Content */}
            <div className="mb-8">
              <p className="text-lg text-gray-600 mb-6">This is to certify that</p>
              <h2 className="text-4xl font-bold text-gray-900 mb-6" style={{fontFamily: 'Poppins, sans-serif'}}>
                {user.name || 'Student Name'}
              </h2>
              <p className="text-lg text-gray-600 mb-4">has successfully completed the</p>
              <h3 className="text-2xl font-bold text-blue-600 mb-6">
                Frontend Development Course
              </h3>
              <p className="text-gray-600 mb-2">
                React, JavaScript, TypeScript - 16 Week Intensive Program
              </p>
              <p className="text-gray-600">
                Final Exam Score: <span className="font-bold text-green-600">{examScore}%</span>
              </p>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-end">
              <div className="text-left">
                <div className="text-sm text-gray-500 mb-1">Date of Completion</div>
                <div className="font-semibold text-gray-900">{completionDate}</div>
              </div>
              <div className="text-center">
                <div className="w-32 h-px bg-gray-400 mb-2"></div>
                <div className="text-sm font-semibold text-gray-700">Internzo Team</div>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500 mb-1">Certificate ID</div>
                <div className="font-mono text-xs text-gray-600">{certificateId}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="text-center space-y-4">
          <button
            onClick={downloadCertificate}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg"
          >
            <Download className="w-5 h-5" />
            <span>Download Certificate (PDF)</span>
          </button>
          
          <div className="text-sm text-gray-500">
            Certificate ID: <span className="font-mono">{certificateId}</span>
          </div>
        </div>

        {/* Verification Note */}
        <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-200">
          <h4 className="font-bold text-blue-900 mb-2">Certificate Verification</h4>
          <p className="text-sm text-blue-800">
            This certificate can be verified using the Certificate ID above. 
            Employers can contact Internzo to verify the authenticity of this certificate.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Certificate;