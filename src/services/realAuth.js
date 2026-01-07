// Real persistent authentication system using localStorage
const USERS_KEY = 'internzo_users';
const CURRENT_USER_KEY = 'internzo_current_user';

// Get all users from localStorage
const getUsers = () => {
  try {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : {};
  } catch {
    return {};
  }
};

// Save users to localStorage
const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// Get current user from localStorage
const getCurrentUser = () => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

// Save current user to localStorage
const saveCurrentUser = (user) => {
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
};

// Hash password (simple but persistent)
const hashPassword = (password) => {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return hash.toString();
};

// Verify password
const verifyPassword = (password, hashedPassword) => {
  return hashPassword(password) === hashedPassword;
};

export const registerUser = async (email, password, name, role = 'student') => {
  const users = getUsers();
  
  // Check if email already exists
  if (users[email]) {
    throw new Error('This email is already registered. Please login instead.');
  }

  // Create user profile
  const userProfile = {
    uid: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    name,
    email,
    role,
    plan: role === 'student' ? 'free' : null,
    isActive: true,
    hashedPassword: hashPassword(password),
    createdAt: new Date().toISOString()
  };

  // Save to localStorage
  users[email] = userProfile;
  saveUsers(users);

  // Auto-login after registration
  const loginData = {
    user: { uid: userProfile.uid },
    profile: {
      name: userProfile.name,
      email: userProfile.email,
      role: userProfile.role,
      plan: userProfile.plan,
      isActive: userProfile.isActive
    }
  };
  
  saveCurrentUser(loginData);
  
  return loginData;
};

export const loginUser = async (email, password) => {
  const users = getUsers();
  const user = users[email];

  // Check if user exists
  if (!user) {
    throw new Error('Account not registered. Please register first.');
  }

  // Verify password
  if (!verifyPassword(password, user.hashedPassword)) {
    throw new Error('Invalid password. Please check your credentials.');
  }

  // Check if account is active
  if (!user.isActive) {
    throw new Error('Your account has been disabled. Contact support.');
  }

  // Create login response
  const loginData = {
    user: { uid: user.uid },
    profile: {
      name: user.name,
      email: user.email,
      role: user.role,
      plan: user.plan,
      isActive: user.isActive
    }
  };

  // Save current user
  saveCurrentUser(loginData);
  
  return loginData;
};

export const logoutUser = () => {
  saveCurrentUser(null);
  return Promise.resolve();
};

export const onAuthChange = (callback) => {
  // Check current user immediately
  const currentUser = getCurrentUser();
  callback(currentUser?.profile || null);

  // Listen for storage changes (multi-tab support)
  const handleStorageChange = (e) => {
    if (e.key === CURRENT_USER_KEY) {
      const user = e.newValue ? JSON.parse(e.newValue) : null;
      callback(user?.profile || null);
    }
  };

  window.addEventListener('storage', handleStorageChange);
  
  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
};

// Real-time email validation
export const checkEmailExists = async (email) => {
  const users = getUsers();
  return !!users[email];
};

// Update user plan (for admin)
export const updateUserPlan = async (email, newPlan) => {
  const users = getUsers();
  if (users[email]) {
    users[email].plan = newPlan;
    saveUsers(users);
    
    // Update current user if it's the same user
    const currentUser = getCurrentUser();
    if (currentUser?.profile?.email === email) {
      currentUser.profile.plan = newPlan;
      saveCurrentUser(currentUser);
    }
    
    return true;
  }
  return false;
};

// Get all users (for admin)
export const getAllUsers = () => {
  const users = getUsers();
  return Object.values(users).map(user => ({
    uid: user.uid,
    name: user.name,
    email: user.email,
    role: user.role,
    plan: user.plan,
    isActive: user.isActive,
    createdAt: user.createdAt
  }));
};

// Deactivate user (for admin)
export const deactivateUser = async (email) => {
  const users = getUsers();
  if (users[email]) {
    users[email].isActive = false;
    saveUsers(users);
    
    // Force logout if it's the current user
    const currentUser = getCurrentUser();
    if (currentUser?.profile?.email === email) {
      saveCurrentUser(null);
    }
    
    return true;
  }
  return false;
};

// Update user data
const updateUser = (userData) => {
  const currentUser = getCurrentUser();
  if (currentUser) {
    const updatedUser = { ...currentUser, ...userData };
    saveCurrentUser(updatedUser);
    
    // Also update in users storage if email exists
    if (currentUser.profile?.email) {
      const users = getUsers();
      if (users[currentUser.profile.email]) {
        users[currentUser.profile.email] = { 
          ...users[currentUser.profile.email], 
          selectedCourse: userData.selectedCourse 
        };
        saveUsers(users);
      }
    }
  }
};

// Main realAuth object
export const realAuth = {
  getCurrentUser,
  updateUser
};