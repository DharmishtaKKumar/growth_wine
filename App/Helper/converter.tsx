/*
 *   File : converter.tsx
 *   Author URI : https://evoqins.com
 *   Description : file for repeated function calls and helper functions
 *   Integrations : null
 *   Version : v1.1
 */

// Function to format number to Indian Rupees format
export const _formatToRupees = (val: string | number): string => {
  if (val === null || val === undefined) return '';
  if (val === '.') return '0.';

  const amount = val?.toString();
  let [integer, decimal] = amount.split('.');

  integer = integer || '0';

  let last_three = integer.substring(integer.length - 3);
  const other_numbers = integer.substring(0, integer.length - 3);

  if (other_numbers !== '') last_three = ',' + last_three;
  const formatted = other_numbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + last_three;

  if (decimal !== undefined) {
    decimal = decimal.substring(0, 2);
    return `${formatted}.${decimal}`;
  }

  return formatted;
};

// Reverse a date from DD-MM-YYYY to YYYY-MM-DD
export const _formatDate = (dateString: string): string => {
  return dateString.split('-').reverse().join('-');
};

// Calculate age from birth date
export const _getAge = (dateString: string): number => {
  const today = new Date();
  const birthDate = new Date(dateString);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age; // return number instead of string
};

// Format amount with suffix (K, Lakh, Cr)
export const _formatAmount = (amount: number): string => {
  if (amount >= 10000000) {
    return (amount / 10000000).toFixed(2) + ' Cr';
  } else if (amount >= 100000) {
    return (amount / 100000).toFixed(2) + ' L';
  } else if (amount >= 1000) {
    return (amount / 1000).toFixed(2) + ' K';
  } else {
    return amount?.toString();
  }
};

// Format notification time: "X hour(s) ago" within 24h, else "Mon DD YYYY"
// Input format from API: "28 Apr 2026 04:45 PM"
export const _formatNotificationTime = (timeString: string): string => {
  if (!timeString) return '';

  const months: { [key: string]: number } = {
    Jan: 0,
    Feb: 1,
    Mar: 2,
    Apr: 3,
    May: 4,
    Jun: 5,
    Jul: 6,
    Aug: 7,
    Sep: 8,
    Oct: 9,
    Nov: 10,
    Dec: 11,
  };

  const match = timeString.match(/(\d{1,2})\s+(\w+)\s+(\d{4})\s+(\d{1,2}):(\d{2})\s+(AM|PM)/i);
  if (!match) return timeString;

  const [, day, monthStr, year, hourStr, minStr, period] = match;
  const monthIdx = months[monthStr.slice(0, 1).toUpperCase() + monthStr.slice(1, 3).toLowerCase()];
  if (monthIdx === undefined) return timeString;

  let hour = parseInt(hourStr, 10);
  if (period.toUpperCase() === 'PM' && hour !== 12) hour += 12;
  if (period.toUpperCase() === 'AM' && hour === 12) hour = 0;

  const date = new Date(
    parseInt(year, 10),
    monthIdx,
    parseInt(day, 10),
    hour,
    parseInt(minStr, 10),
  );

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffMs >= 0 && diffHours < 24) {
    if (diffMinutes < 1) return 'Just now';
    if (diffHours < 1) return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'} ago`;
    return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
  }

  const monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  return `${monthNames[date.getMonth()]} ${date.getDate()} ${date.getFullYear()}`;
};

// Get suffix (st, nd, rd, th) for dates
export function _getSuffixesDate(day: string | number): string {
  const date = day?.toString();
  if (date === '1' || date === '21' || date === '31') {
    return 'st';
  } else if (date === '2' || date === '22') {
    return 'nd';
  } else if (date === '3' || date === '23') {
    return 'rd';
  } else {
    return 'th';
  }
}
