import { checkEmailExists } from './authService';

// Real-time credential validation
export const validateCredentials = async (email, password) => {
  if (!email || !password) {
    return { valid: false, message: 'Please enter both email and password' };
  }

  // Check if email exists
  const emailExists = await checkEmailExists(email);
  if (!emailExists) {
    return { valid: false, message: 'Email not registered. Please register first.' };
  }

  // For demo, we can't verify password without attempting login
  // In real Firebase, this would be handled by signInWithEmailAndPassword
  return { valid: true, message: 'Credentials look valid' };
};

// Check if email format is valid
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Check if password meets minimum requirements
export const isValidPassword = (password) => {
  return password && password.length >= 6;
};