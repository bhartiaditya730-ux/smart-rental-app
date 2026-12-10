import {
  validateEmail,
  validateFullName,
  validateOtp,
  validatePassword,
  validateRentalDays,
  validateRequiredText,
} from '@/utils/validation';

describe('validation utilities', () => {
  test('validateEmail accepts valid emails and rejects invalid ones', () => {
    expect(validateEmail('user@example.com').valid).toBe(true);
    expect(validateEmail('').valid).toBe(false);
    expect(validateEmail('invalid-email').valid).toBe(false);
  });

  test('validatePassword enforces minimum 6 characters', () => {
    expect(validatePassword('secret1').valid).toBe(true);
    expect(validatePassword('12345').valid).toBe(false);
    expect(validatePassword('').valid).toBe(false);
  });

  test('validateFullName enforces minimum 2 characters', () => {
    expect(validateFullName('Aditya Bharti').valid).toBe(true);
    expect(validateFullName('A').valid).toBe(false);
    expect(validateFullName('  ').valid).toBe(false);
  });

  test('validateOtp enforces 6 digits', () => {
    expect(validateOtp('123456').valid).toBe(true);
    expect(validateOtp('12345').valid).toBe(false);
    expect(validateOtp('abcdef').valid).toBe(false);
  });

  test('validateRentalDays enforces integer 1..90', () => {
    expect(validateRentalDays(3).valid).toBe(true);
    expect(validateRentalDays(0).valid).toBe(false);
    expect(validateRentalDays(91).valid).toBe(false);
    expect(validateRentalDays(2.5).valid).toBe(false);
  });

  test('validateRequiredText enforces non-empty minimum length', () => {
    expect(validateRequiredText('Damaged handle', 'Description').valid).toBe(true);
    expect(validateRequiredText('Hi', 'Description', 3).valid).toBe(false);
  });
});
