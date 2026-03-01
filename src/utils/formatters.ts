import { Currency } from '../types';

/**
 * Formats a number into specified currency format.
 * Supports regional numbering systems.
 */
export const formatCurrency = (amount: number, currency: Currency = 'INR', useShorthand: boolean = false): string => {
  if (useShorthand) {
    if (currency === 'INR') {
      if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
      if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} L`;
    }
    if (amount >= 1000000) return `${getCurrencySymbol(currency)}${(amount / 1000000).toFixed(1)}M`;
    if (amount >= 1000) return `${getCurrencySymbol(currency)}${(amount / 1000).toFixed(1)}K`;
  }

  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatINR = (amount: number, useShorthand: boolean = false): string => {
  return formatCurrency(amount, 'INR', useShorthand);
};

const getCurrencySymbol = (currency: Currency): string => {
  switch (currency) {
    case 'INR': return '₹';
    case 'USD': return '$';
    case 'EUR': return '€';
    case 'GBP': return '£';
    case 'JPY': return '¥';
    default: return '$';
  }
};
