export const validateEmail = (email) => {
  if (!email) return 'Email is required.';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return 'Please enter a valid email address.';
  }
  return '';
};

export const validateName = (name) => {
  if (!name) return 'Name is required.';
  const trimmed = name.trim();
  if (trimmed.length < 20) {
    return `Name must be at least 20 characters (currently ${trimmed.length}).`;
  }
  if (trimmed.length > 60) {
    return `Name must not exceed 60 characters (currently ${trimmed.length}).`;
  }
  return '';
};

export const validateAddress = (address) => {
  if (!address) return 'Address is required.';
  const trimmed = address.trim();
  if (trimmed.length === 0) return 'Address cannot be empty.';
  if (trimmed.length > 400) {
    return `Address must not exceed 400 characters (currently ${trimmed.length}).`;
  }
  return '';
};

export const validatePassword = (password) => {
  if (!password) return 'Password is required.';
  if (password.length < 8 || password.length > 16) {
    return 'Password must be between 8 and 16 characters.';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter (A-Z).';
  }
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    return 'Password must contain at least one special character (e.g. !@#$%^&*).';
  }
  return '';
};
