import type { Currency } from '../types';

export const formatCurrency = (amount: number, currency: Currency = 'INR'): string => {
  const locales: Record<Currency, string> = {
    'INR': 'en-IN',
    'USD': 'en-US',
    'EUR': 'de-DE'
  };

  return new Intl.NumberFormat(locales[currency], {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDateMMM = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(date);
  } catch (e) {
    return dateString;
  }
};
