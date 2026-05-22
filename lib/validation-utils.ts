/**
 * Input validation utilities
 */

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

/**
 * Email validation
 */
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Phone number validation (Indonesia format)
 */
export const validatePhoneIndonesia = (phone: string): boolean => {
  const phoneRegex = /^(\+62|0)[0-9]{9,12}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

/**
 * Quantity validation with boundaries
 */
export const validateProductQuantity = (
  quantity: number,
  min: number = 1,
  max: number = 100
): ValidationResult => {
  const errors: ValidationError[] = [];

  if (!Number.isInteger(quantity)) {
    errors.push({
      field: 'quantity',
      message: 'Jumlah harus berupa angka bulat',
    });
  }

  if (quantity < min) {
    errors.push({
      field: 'quantity',
      message: `Jumlah minimal adalah ${min}`,
    });
  }

  if (quantity > max) {
    errors.push({
      field: 'quantity',
      message: `Jumlah maksimal adalah ${max}`,
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Price validation
 */
export const validatePrice = (price: number): ValidationResult => {
  const errors: ValidationError[] = [];

  if (typeof price !== 'number' || isNaN(price)) {
    errors.push({
      field: 'price',
      message: 'Harga harus berupa angka',
    });
  }

  if (price < 0) {
    errors.push({
      field: 'price',
      message: 'Harga tidak boleh negatif',
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * URL validation
 */
export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Text length validation
 */
export const validateTextLength = (
  text: string,
  min: number = 1,
  max: number = 500
): ValidationResult => {
  const errors: ValidationError[] = [];
  const length = text.trim().length;

  if (length < min) {
    errors.push({
      field: 'text',
      message: `Teks minimal harus ${min} karakter`,
    });
  }

  if (length > max) {
    errors.push({
      field: 'text',
      message: `Teks maksimal hanya ${max} karakter`,
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

/**
 * Generic field validator
 */
export const validateField = (
  field: string,
  value: unknown,
  rules: {
    required?: boolean;
    type?: string;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
    pattern?: RegExp;
    custom?: (value: unknown) => boolean;
  }
): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Check required
  if (rules.required && (!value || (typeof value === 'string' && !value.trim()))) {
    errors.push({
      field,
      message: 'Field ini wajib diisi',
    });
    return errors;
  }

  if (!value) return errors;

  // Type check
  if (rules.type && typeof value !== rules.type) {
    errors.push({
      field,
      message: `Field harus bertipe ${rules.type}`,
    });
  }

  // String length checks
  if (typeof value === 'string') {
    if (rules.minLength && value.length < rules.minLength) {
      errors.push({
        field,
        message: `Minimal ${rules.minLength} karakter`,
      });
    }

    if (rules.maxLength && value.length > rules.maxLength) {
      errors.push({
        field,
        message: `Maksimal ${rules.maxLength} karakter`,
      });
    }

    if (rules.pattern && !rules.pattern.test(value)) {
      errors.push({
        field,
        message: 'Format tidak valid',
      });
    }
  }

  // Number range checks
  if (typeof value === 'number') {
    if (rules.min !== undefined && value < rules.min) {
      errors.push({
        field,
        message: `Nilai minimal adalah ${rules.min}`,
      });
    }

    if (rules.max !== undefined && value > rules.max) {
      errors.push({
        field,
        message: `Nilai maksimal adalah ${rules.max}`,
      });
    }
  }

  // Custom validation
  if (rules.custom && !rules.custom(value)) {
    errors.push({
      field,
      message: 'Validasi kustom gagal',
    });
  }

  return errors;
};
