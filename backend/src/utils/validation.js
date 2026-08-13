/**
 * Backend Validation Utility for Roxiler Store Rating System
 * Rules:
 * - Name: 20 to 60 characters
 * - Address: Max 400 characters
 * - Password: 8 to 16 characters, at least 1 uppercase letter, at least 1 special character
 * - Email: Standard email format
 * - Rating: Integer from 1 to 5
 */

const validateEmail = (email) => {
  if (!email || typeof email !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
};

const validateName = (name) => {
  if (!name || typeof name !== 'string') return false;
  const trimmed = name.trim();
  return trimmed.length >= 20 && trimmed.length <= 60;
};

const validateAddress = (address) => {
  if (!address || typeof address !== 'string') return false;
  const trimmed = address.trim();
  return trimmed.length > 0 && trimmed.length <= 400;
};

const validatePassword = (password) => {
  if (!password || typeof password !== 'string') return false;
  if (password.length < 8 || password.length > 16) return false;
  const hasUppercase = /[A-Z]/.test(password);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
  return hasUppercase && hasSpecial;
};

const validateRating = (rating) => {
  const num = Number(rating);
  return Number.isInteger(num) && num >= 1 && num <= 5;
};

const validateUserRegistration = ({ name, email, password, address }) => {
  const errors = {};

  if (!validateName(name)) {
    errors.name = 'Name must be between 20 and 60 characters long.';
  }

  if (!validateEmail(email)) {
    errors.email = 'Must be a valid email address.';
  }

  if (!validatePassword(password)) {
    errors.password = 'Password must be 8-16 characters and contain at least 1 uppercase letter and 1 special character.';
  }

  if (!validateAddress(address)) {
    errors.address = 'Address is required and must not exceed 400 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

module.exports = {
  validateEmail,
  validateName,
  validateAddress,
  validatePassword,
  validateRating,
  validateUserRegistration
};
