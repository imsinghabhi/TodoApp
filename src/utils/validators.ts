export const validators = {
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  },

  isValidPassword: (password: string): { isValid: boolean; message?: string } => {
    if (!password) {
      return { isValid: false, message: 'Password is required' };
    }
    if (password.length < 6) {
      return { isValid: false, message: 'Password must be at least 6 characters' };
    }
    return { isValid: true };
  },

  isValidTitle: (title: string): { isValid: boolean; message?: string } => {
    if (!title || !title.trim()) {
      return { isValid: false, message: 'Title cannot be empty' };
    }
    if (title.trim().length > 60) {
      return { isValid: false, message: 'Title must be 60 characters or less' };
    }
    return { isValid: true };
  },
};
