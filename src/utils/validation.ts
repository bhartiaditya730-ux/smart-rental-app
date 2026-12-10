export type ValidationResult = {
  valid: boolean;
  error?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): ValidationResult {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Email address is required.' };
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validatePassword(password: string): ValidationResult {
  if (!password) {
    return { valid: false, error: 'Password is required.' };
  }
  if (password.length < 6) {
    return { valid: false, error: 'Password must be at least 6 characters.' };
  }
  return { valid: true };
}

export function validateFullName(fullName: string): ValidationResult {
  const trimmed = fullName.trim();
  if (!trimmed) {
    return { valid: false, error: 'Full name is required.' };
  }
  if (trimmed.length < 2) {
    return { valid: false, error: 'Full name must be at least 2 characters.' };
  }
  return { valid: true };
}

export function validateOtp(otp: string): ValidationResult {
  const trimmed = otp.trim();
  if (!/^\d{6}$/.test(trimmed)) {
    return { valid: false, error: 'Please enter the 6-digit verification code.' };
  }
  return { valid: true };
}

export function validateRentalDays(days: number): ValidationResult {
  if (!Number.isInteger(days) || days < 1 || days > 90) {
    return { valid: false, error: 'Rental duration must be between 1 and 90 days.' };
  }
  return { valid: true };
}

export function validateRequiredText(value: string, fieldLabel: string, minLength = 3): ValidationResult {
  const trimmed = value.trim();
  if (!trimmed) {
    return { valid: false, error: `${fieldLabel} is required.` };
  }
  if (trimmed.length < minLength) {
    return { valid: false, error: `${fieldLabel} must be at least ${minLength} characters.` };
  }
  return { valid: true };
}
