/*
 *   File : converter.tsx
 *   Author URI : https://evoqins.com
 *   Description : file for repeated function calls and helper functions
 *   Integrations : null
 *   Version : v1.1
 */

// for converting the numbers to rupees format
// export const _formatToRupees = (val: number | string): string => {
//   if (val === null || val === undefined) return '';

//   const num = Number(String(val).replace(/,/g, '')); // remove commas if present

//   if (isNaN(num)) return ''; // avoid NaN

//   const amount = num.toFixed(0); // avoid decimal
//   let last_three = amount.slice(-3);
//   const other_numbers = amount.slice(0, -3);

//   if (other_numbers !== '') last_three = ',' + last_three;
//   const res = other_numbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + last_three;
//   return res;
// };

export const _formatToRupees = (val: string | number): string => {
  if (val === null || val === undefined) return '';
  if (val === '.') return '0.'; // If empty or ".", return "0."
  // console.log('value entered:: ', val);

  const amount = val.toString();
  let [integer, decimal] = amount.split('.');

  // Ensure integer is "0" if empty (handles cases like ".5")
  integer = integer || '0';

  let last_three = integer.substring(integer.length - 3);
  const other_numbers = integer.substring(0, integer.length - 3);

  if (other_numbers !== '') last_three = ',' + last_three;
  const formatted = other_numbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + last_three;

  // Limit decimal places to 2
  if (decimal !== undefined) {
    decimal = decimal.substring(0, 2); // Keep only first 2 decimal digits
    return `${formatted}.${decimal}`;
  }

  return formatted;
};

// Function to return reverse formatted date in YYYY-MM-DD
export const _formatDate = (dateString: string): string => {
  return dateString.split('-').reverse().join('-');
};

// Function to get age
export const _getAge = (dateString: string): string => {
  const today = new Date();
  const birthDate = new Date(dateString);
  const age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
};

// Function to set the suffixes after the date
export function _getSuffixesDate(day: Number) {
  if (day == 1 || day == 21) {
    return 'st';
  } else if (day == 2 || day == 22) {
    return 'nd';
  } else if (day == 3 || day == 23) {
    return 'rd';
  } else {
    return 'th';
  }
}

export const _formatAmount = (amount: any) => {
  if (amount >= 10000000) {
    return (amount / 10000000).toFixed(2) + ' Cr'; // Crore
  } else if (amount >= 100000) {
    return (amount / 100000).toFixed(2) + ' Lakh'; // Lakh
  } else if (amount >= 1000) {
    return (amount / 1000).toFixed(2) + ' K'; // Thousand (K)
  } else {
    return amount.toString(); // If less than 1000, return the number itself
  }
};
