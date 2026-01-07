// Mock demo accounts for testing without Firebase
const DEMO_ACCOUNTS = {
  'student@demo.com': {
    password: 'password',
    profile: {
      name: 'Demo Student',
      email: 'student@demo.com',
      role: 'student',
      plan: 'free'
    }
  },
  'company@demo.com': {
    password: 'password',
    profile: {
      name: 'Demo Company',
      email: 'company@demo.com',
      role: 'company',
      plan: null
    }
  },
  'admin@demo.com': {
    password: 'password',
    profile: {
      name: 'Demo Admin',
      email: 'admin@demo.com',
      role: 'admin',
      plan: null
    }
  }
};

export const loginUser = async (email, password) => {
  // Bypass login - accept any email/password
  if (email && password) {
    // Determine role from email
    let role = 'student';
    let name = 'Demo User';
    let plan = 'free';
    
    if (email.includes('admin')) {
      role = 'admin';
      name = 'Admin User';
      plan = null;
    } else if (email.includes('company')) {
      role = 'company';
      name = 'Company User';
      plan = null;
    } else {
      name = 'Student User';
    }
    
    return {
      user: { uid: email.replace('@', '_').replace('.', '_') },
      profile: { name, email, role, plan }
    };
  }
  
  throw new Error('Please enter email and password');
};

export const registerUser = async (email, password, name, role = 'student') => {
  // For demo, just create a mock user
  const mockUser = {
    user: { uid: email.replace('@', '_').replace('.', '_') },
    profile: {
      name,
      email,
      role,
      plan: role === 'student' ? 'free' : null
    }
  };
  
  return mockUser;
};

export const logoutUser = () => Promise.resolve();

export const onAuthChange = (callback) => {
  // Mock auth state - simulate logged in user
  setTimeout(() => {
    callback(null); // Start with no user
  }, 100);
  return () => {}; // unsubscribe function
};