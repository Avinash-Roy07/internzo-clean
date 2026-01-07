import { useState, useEffect } from 'react';
import { registerUser, checkEmailExists } from '../services/authService';
import { useNavigate, Link } from 'react-router-dom';
import { AlertCircle, CheckCircle } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailStatus, setEmailStatus] = useState(null); // null, 'checking', 'available', 'taken'
  const [passwordStatus, setPasswordStatus] = useState(null); // null, 'weak', 'medium', 'strong'
  const [passwordMatch, setPasswordMatch] = useState(null); // null, true, false
  const navigate = useNavigate();

  // Real-time password validation
  useEffect(() => {
    if (!formData.password) {
      setPasswordStatus(null);
      return;
    }

    const validatePassword = (password) => {
      const minLength = password.length >= 8;
      const hasUpper = /[A-Z]/.test(password);
      const hasLower = /[a-z]/.test(password);
      const hasNumber = /\d/.test(password);
      const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
      const notCommon = !['12345', '123456', 'password', 'qwerty', 'abc123'].includes(password.toLowerCase());
      
      const score = [minLength, hasUpper, hasLower, hasNumber, hasSpecial, notCommon].filter(Boolean).length;
      
      if (score < 3) return 'weak';
      if (score < 5) return 'medium';
      return 'strong';
    };

    setPasswordStatus(validatePassword(formData.password));
  }, [formData.password]);

  // Real-time password match validation
  useEffect(() => {
    if (!formData.confirmPassword) {
      setPasswordMatch(null);
      return;
    }
    setPasswordMatch(formData.password === formData.confirmPassword);
  }, [formData.password, formData.confirmPassword]);
  useEffect(() => {
    if (!formData.email || formData.email.length < 5) {
      setEmailStatus(null);
      return;
    }

    const checkEmail = async () => {
      setEmailStatus('checking');
      try {
        const exists = await checkEmailExists(formData.email);
        setEmailStatus(exists ? 'taken' : 'available');
      } catch (error) {
        setEmailStatus(null);
      }
    };

    const timeoutId = setTimeout(checkEmail, 500);
    return () => clearTimeout(timeoutId);
  }, [formData.email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (emailStatus === 'taken') {
      setError('This email is already registered. Please login instead.');
      return;
    }
    
    if (passwordStatus === 'weak') {
      setError('Password is too weak. Please create a stronger password.');
      return;
    }
    
    if (!passwordMatch) {
      setError('Passwords do not match.');
      return;
    }
    
    setLoading(true);
    setError('');

    try {
      await registerUser(formData.email, formData.password, formData.name, formData.role);
      
      // Route based on role
      if (formData.role === 'admin') {
        navigate('/admin');
      } else if (formData.role === 'company') {
        navigate('/company');
      } else {
        navigate('/student/program-selection');
      }
    } catch (error) {
      setError(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const getEmailStatusIcon = () => {
    switch(emailStatus) {
      case 'checking':
        return <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>;
      case 'available':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'taken':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getEmailStatusText = () => {
    switch(emailStatus) {
      case 'checking':
        return <span className="text-blue-600 text-xs">Checking availability...</span>;
      case 'available':
        return <span className="text-green-600 text-xs">Email available</span>;
      case 'taken':
        return <span className="text-red-600 text-xs">Email already registered</span>;
      default:
        return null;
    }
  };

  const getPasswordStatusIcon = () => {
    switch(passwordStatus) {
      case 'weak':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'medium':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'strong':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      default:
        return null;
    }
  };

  const getPasswordStatusText = () => {
    switch(passwordStatus) {
      case 'weak':
        return <span className="text-red-600 text-xs">Weak password</span>;
      case 'medium':
        return <span className="text-yellow-600 text-xs">Medium strength</span>;
      case 'strong':
        return <span className="text-green-600 text-xs">Strong password</span>;
      default:
        return null;
    }
  };

  const getPasswordMatchIcon = () => {
    if (passwordMatch === null) return null;
    return passwordMatch ? 
      <CheckCircle className="h-4 w-4 text-green-500" /> : 
      <AlertCircle className="h-4 w-4 text-red-500" />;
  };

  const getPasswordMatchText = () => {
    if (passwordMatch === null) return null;
    return passwordMatch ? 
      <span className="text-green-600 text-xs">Passwords match</span> : 
      <span className="text-red-600 text-xs">Passwords don't match</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pure-white to-primary-50 flex flex-col relative overflow-hidden">
      {/* Top Navbar */}
      <nav className="bg-transparent p-4 relative z-20">
        <div className="flex justify-between items-center">
          <div className="bg-rapido-yellow px-5 py-2 rounded-full text-2xl font-bold text-jet-black" style={{fontFamily: 'Poppins, sans-serif', letterSpacing: '-0.5px'}}>
            Internzo
          </div>
          <div className="flex space-x-2">
            <div className="w-8 h-8 bg-orange-400 rounded-full opacity-80"></div>
            <div className="w-6 h-6 bg-orange-500 rounded-full opacity-70"></div>
            <div className="w-10 h-10 bg-orange-300 rounded-full opacity-60"></div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4 pt-24 relative">
        {/* Background Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Orange circular shapes in right corner */}
          <div className="absolute top-4 right-4 w-16 h-16 bg-orange-400 opacity-20 rounded-full"></div>
          <div className="absolute top-12 right-12 w-12 h-12 bg-orange-500 opacity-25 rounded-full"></div>
          <div className="absolute top-20 right-8 w-8 h-8 bg-orange-300 opacity-30 rounded-full"></div>
          <div className="absolute top-8 right-20 w-10 h-10 bg-orange-600 opacity-15 rounded-full"></div>
          <div className="absolute top-16 right-24 w-6 h-6 bg-orange-400 opacity-35 rounded-full"></div>
          
          {/* Small Circles - distributed across screen */}
          <div className="absolute top-8 left-8 w-6 h-6 bg-gray-300 opacity-30 rounded-full"></div>
          <div className="absolute top-12 right-16 w-4 h-4 bg-blue-200 opacity-35 rounded-full"></div>
          <div className="absolute top-20 left-1/4 w-8 h-8 bg-green-200 opacity-25 rounded-full"></div>
          <div className="absolute top-32 right-1/3 w-5 h-5 bg-purple-200 opacity-30 rounded-full"></div>
          <div className="absolute top-1/3 left-12 w-7 h-7 bg-indigo-200 opacity-28 rounded-full"></div>
          <div className="absolute top-1/3 right-8 w-6 h-6 bg-teal-200 opacity-32 rounded-full"></div>
          <div className="absolute top-1/2 left-6 w-5 h-5 bg-cyan-200 opacity-25 rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-8 h-8 bg-slate-300 opacity-30 rounded-full"></div>
          <div className="absolute top-2/3 left-1/3 w-4 h-4 bg-emerald-200 opacity-35 rounded-full"></div>
          <div className="absolute top-2/3 right-12 w-6 h-6 bg-violet-200 opacity-28 rounded-full"></div>
          <div className="absolute bottom-1/3 left-8 w-7 h-7 bg-sky-200 opacity-30 rounded-full"></div>
          <div className="absolute bottom-1/3 right-1/3 w-5 h-5 bg-rose-200 opacity-25 rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-6 h-6 bg-amber-200 opacity-32 rounded-full"></div>
          <div className="absolute bottom-16 right-16 w-4 h-4 bg-lime-200 opacity-28 rounded-full"></div>
          <div className="absolute bottom-8 left-16 w-8 h-8 bg-stone-300 opacity-30 rounded-full"></div>
          <div className="absolute bottom-12 right-8 w-5 h-5 bg-zinc-300 opacity-25 rounded-full"></div>
          
          {/* Additional circles for more coverage */}
          <div className="absolute top-4 left-1/2 w-3 h-3 bg-cyan-200 opacity-35 rounded-full"></div>
          <div className="absolute top-28 left-2/3 w-7 h-7 bg-slate-300 opacity-28 rounded-full"></div>
          <div className="absolute top-44 right-1/2 w-4 h-4 bg-emerald-200 opacity-30 rounded-full"></div>
          <div className="absolute top-60 left-3/4 w-6 h-6 bg-violet-200 opacity-25 rounded-full"></div>
          <div className="absolute bottom-4 left-2/3 w-5 h-5 bg-sky-200 opacity-32 rounded-full"></div>
          <div className="absolute bottom-28 right-1/2 w-3 h-3 bg-rose-200 opacity-28 rounded-full"></div>
          <div className="absolute bottom-44 left-1/2 w-8 h-8 bg-amber-200 opacity-30 rounded-full"></div>
          <div className="absolute bottom-60 right-3/4 w-4 h-4 bg-lime-200 opacity-25 rounded-full"></div>
          
          {/* Small Squares/Diamonds */}
          <div className="absolute top-16 left-1/3 w-4 h-4 bg-blue-200 opacity-30 rotate-45"></div>
          <div className="absolute top-24 right-1/4 w-5 h-5 bg-green-200 opacity-28 rotate-12"></div>
          <div className="absolute top-40 left-8 w-3 h-3 bg-purple-200 opacity-35 rotate-45"></div>
          <div className="absolute top-1/2 right-6 w-6 h-6 bg-indigo-200 opacity-25 rotate-30"></div>
          <div className="absolute bottom-1/4 left-12 w-4 h-4 bg-teal-200 opacity-30 rotate-45"></div>
          <div className="absolute bottom-1/3 right-1/4 w-5 h-5 bg-cyan-200 opacity-28 rotate-15"></div>
          <div className="absolute bottom-24 left-1/3 w-3 h-3 bg-slate-300 opacity-32 rotate-45"></div>
          <div className="absolute bottom-40 right-12 w-6 h-6 bg-emerald-200 opacity-25 rotate-60"></div>
          
          {/* More squares for coverage */}
          <div className="absolute top-6 right-1/3 w-4 h-4 bg-violet-200 opacity-30 rotate-45"></div>
          <div className="absolute top-36 left-3/4 w-3 h-3 bg-sky-200 opacity-28 rotate-30"></div>
          <div className="absolute top-52 right-3/4 w-5 h-5 bg-rose-200 opacity-25 rotate-45"></div>
          <div className="absolute bottom-6 right-1/3 w-6 h-6 bg-amber-200 opacity-32 rotate-15"></div>
          <div className="absolute bottom-36 left-3/4 w-4 h-4 bg-lime-200 opacity-28 rotate-45"></div>
          <div className="absolute bottom-52 right-3/4 w-3 h-3 bg-stone-300 opacity-30 rotate-60"></div>
          
          {/* Small Triangles */}
          <div className="absolute top-1/4 left-16 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-violet-200 opacity-30"></div>
          <div className="absolute top-1/3 right-20 w-0 h-0 border-l-[5px] border-r-[5px] border-b-[7px] border-l-transparent border-r-transparent border-b-sky-200 opacity-28"></div>
          <div className="absolute top-1/2 left-1/4 w-0 h-0 border-l-[7px] border-r-[7px] border-b-[9px] border-l-transparent border-r-transparent border-b-rose-200 opacity-25"></div>
          <div className="absolute bottom-1/2 right-1/3 w-0 h-0 border-l-[4px] border-r-[4px] border-b-[6px] border-l-transparent border-r-transparent border-b-amber-200 opacity-32"></div>
          <div className="absolute bottom-1/4 left-20 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-lime-200 opacity-28"></div>
          <div className="absolute bottom-1/3 right-8 w-0 h-0 border-l-[5px] border-r-[5px] border-b-[7px] border-l-transparent border-r-transparent border-b-stone-300 opacity-30"></div>
          
          {/* More triangles */}
          <div className="absolute top-10 left-3/4 w-0 h-0 border-l-[4px] border-r-[4px] border-b-[6px] border-l-transparent border-r-transparent border-b-zinc-300 opacity-25"></div>
          <div className="absolute top-50 right-3/4 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[8px] border-l-transparent border-r-transparent border-b-blue-200 opacity-30"></div>
          <div className="absolute bottom-10 left-3/4 w-0 h-0 border-l-[5px] border-r-[5px] border-b-[7px] border-l-transparent border-r-transparent border-b-green-200 opacity-28"></div>
          <div className="absolute bottom-50 right-3/4 w-0 h-0 border-l-[7px] border-r-[7px] border-b-[9px] border-l-transparent border-r-transparent border-b-purple-200 opacity-32"></div>
          
          {/* Small Lines/Rectangles */}
          <div className="absolute top-1/4 right-12 w-1 h-6 bg-zinc-300 opacity-28 rotate-15"></div>
          <div className="absolute top-1/3 left-20 w-1 h-8 bg-blue-200 opacity-30 rotate-30"></div>
          <div className="absolute top-1/2 right-1/4 w-2 h-5 bg-green-200 opacity-25 rotate-45"></div>
          <div className="absolute bottom-1/3 left-16 w-1 h-7 bg-purple-200 opacity-32 rotate-60"></div>
          <div className="absolute bottom-1/4 right-20 w-2 h-4 bg-indigo-200 opacity-28 rotate-12"></div>
          <div className="absolute bottom-1/2 left-1/4 w-1 h-6 bg-teal-200 opacity-30 rotate-75"></div>
          
          {/* More lines */}
          <div className="absolute top-14 left-3/4 w-2 h-5 bg-cyan-200 opacity-25 rotate-20"></div>
          <div className="absolute top-46 right-3/4 w-1 h-7 bg-slate-300 opacity-30 rotate-45"></div>
          <div className="absolute bottom-14 left-3/4 w-2 h-4 bg-emerald-200 opacity-28 rotate-30"></div>
          <div className="absolute bottom-46 right-3/4 w-1 h-6 bg-violet-200 opacity-32 rotate-60"></div>
        </div>

        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-jet-black mb-2">Join Internzo</h1>
            <p className="text-gray-600">Start your internship journey</p>
          </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-jet-black mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-jet-black mb-2">
              Email
            </label>
            <div className="relative">
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className={`w-full px-4 py-3 pr-10 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  emailStatus === 'taken' ? 'border-red-300' : 
                  emailStatus === 'available' ? 'border-green-300' : 'border-gray-300'
                }`}
                required
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                {getEmailStatusIcon()}
              </div>
            </div>
            {getEmailStatusText()}
          </div>

          <div>
            <label className="block text-sm font-medium text-jet-black mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className={`w-full px-4 py-3 pr-10 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  passwordStatus === 'weak' ? 'border-red-300' : 
                  passwordStatus === 'strong' ? 'border-green-300' : 'border-gray-300'
                }`}
                required
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                {getPasswordStatusIcon()}
              </div>
            </div>
            {getPasswordStatusText()}
            {formData.password && (
              <div className="mt-2 text-xs text-gray-600">
                <p>Password must contain:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li className={formData.password.length >= 8 ? 'text-green-600' : 'text-red-600'}>
                    At least 8 characters
                  </li>
                  <li className={/[A-Z]/.test(formData.password) ? 'text-green-600' : 'text-red-600'}>
                    One uppercase letter
                  </li>
                  <li className={/[a-z]/.test(formData.password) ? 'text-green-600' : 'text-red-600'}>
                    One lowercase letter
                  </li>
                  <li className={/\d/.test(formData.password) ? 'text-green-600' : 'text-red-600'}>
                    One number
                  </li>
                  <li className={/[!@#$%^&*(),.?":{}|<>]/.test(formData.password) ? 'text-green-600' : 'text-red-600'}>
                    One special character
                  </li>
                </ul>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-jet-black mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                className={`w-full px-4 py-3 pr-10 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  passwordMatch === false ? 'border-red-300' : 
                  passwordMatch === true ? 'border-green-300' : 'border-gray-300'
                }`}
                required
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                {getPasswordMatchIcon()}
              </div>
            </div>
            {getPasswordMatchText()}
          </div>

          <div>
            <label className="block text-sm font-medium text-jet-black mb-2">
              I am a
            </label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="student">Student</option>
              <option value="company">Company</option>
            </select>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
              <span className="text-red-700 text-sm">{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || emailStatus === 'taken' || emailStatus === 'checking' || passwordStatus === 'weak' || !passwordMatch}
            className="w-full bg-rapido-yellow hover:bg-primary-600 text-jet-black font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign in
            </Link>
          </p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Register;