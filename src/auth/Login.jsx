import { useState, useEffect } from 'react';
import { loginUser } from '../services/authService';
import { validateCredentials, isValidEmail } from '../services/loginValidation';
import { useNavigate, Link } from 'react-router-dom';
import { AlertCircle, CheckCircle, Eye, EyeOff } from 'lucide-react';
import LoadingScreen from '../components/LoadingScreen';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showLoadingScreen, setShowLoadingScreen] = useState(false);
  const [error, setError] = useState('');
  const [emailValid, setEmailValid] = useState(null);
  const [credentialStatus, setCredentialStatus] = useState(null);
  const navigate = useNavigate();

  // Real-time email validation
  useEffect(() => {
    if (!email) {
      setEmailValid(null);
      return;
    }
    setEmailValid(isValidEmail(email));
  }, [email]);

  // Real-time credential validation
  useEffect(() => {
    if (!email || !password || !emailValid) {
      setCredentialStatus(null);
      return;
    }

    const validateCreds = async () => {
      try {
        const result = await validateCredentials(email, password);
        setCredentialStatus(result);
      } catch (error) {
        setCredentialStatus({ valid: false, message: 'Validation error' });
      }
    };

    const timeoutId = setTimeout(validateCreds, 800);
    return () => clearTimeout(timeoutId);
  }, [email, password, emailValid]);

  const handleLoadingComplete = () => {
    // Route based on role after loading
    const currentUser = JSON.parse(localStorage.getItem('internzo_current_user'));
    if (currentUser?.profile?.role === 'admin') {
      navigate('/admin');
    } else if (currentUser?.profile?.role === 'company') {
      navigate('/company');
    } else {
      navigate('/student/program-selection');
    }
  };

  if (showLoadingScreen) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { user, profile } = await loginUser(email, password);
      
      // Show loading screen
      setShowLoadingScreen(true);
    } catch (error) {
      setError(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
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
            <h1 className="text-3xl font-bold text-jet-black mb-2">Internzo</h1>
            <p className="text-gray-600">Get Internship Ready</p>
          </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-jet-black mb-2">
              Email
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full px-4 py-3 pr-10 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  emailValid === false ? 'border-red-300' : 
                  emailValid === true ? 'border-green-300' : 'border-gray-300'
                }`}
                required
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                {emailValid === true && <CheckCircle className="h-4 w-4 text-green-500" />}
                {emailValid === false && <AlertCircle className="h-4 w-4 text-red-500" />}
              </div>
            </div>
            {emailValid === false && (
              <span className="text-red-600 text-xs">Please enter a valid email</span>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-jet-black mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 pr-20 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </div>

          {credentialStatus && !credentialStatus.valid && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-yellow-500 flex-shrink-0" />
              <span className="text-yellow-700 text-sm">{credentialStatus.message}</span>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
              <div className="flex-1">
                <span className="text-red-700 text-sm">{error}</span>
                {error.includes('not registered') && (
                  <div className="mt-2">
                    <Link 
                      to="/register" 
                      className="text-red-600 hover:text-red-700 font-medium text-sm underline"
                    >
                      Register here →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-rapido-yellow hover:bg-primary-600 text-jet-black font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign up
            </Link>
          </p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Login;