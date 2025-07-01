/*
 *   File : converter.tsx
 *   Author URI : https://evoqins.com
 *   Description : file for repeated function calls and helper functions
 *   Integrations : null
 *   Version : v1.1
 */

// for converting the numbers to rupees format
export const _formatToRupees = (val: number | string): string => {
  if (val === null || val === undefined) return '';

  const num = Number(String(val).replace(/,/g, '')); // remove commas if present

  if (isNaN(num)) return ''; // avoid NaN

  const amount = num.toFixed(0); // avoid decimal
  let last_three = amount.slice(-3);
  const other_numbers = amount.slice(0, -3);

  if (other_numbers !== '') last_three = ',' + last_three;
  const res = other_numbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + last_three;
  return res;
};
