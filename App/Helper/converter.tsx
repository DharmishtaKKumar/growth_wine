/*
 *   File : converter.tsx
 *   Author URI : https://evoqins.com
 *   Description : file for repeated function calls and helper functions
 *   Integrations : null
 *   Version : v1.1
 */

// for converting the numbers to rupees format
export const _formatToRupees = (val: number) => {
    var amount = Number(val).toFixed();
    amount = amount.toString();
    var last_three = amount.substring(amount.length - 3);
    var other_numbers = amount.substring(0, amount.length - 3);
    if (other_numbers != '')
        last_three = ',' + last_three;
    var res = other_numbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + last_three;
    return res;
}

export function _amountFormat(val: number) {
    let value = Math.floor(val * 100) / 100;     // rounds value to two decimal places
    let string_value = value.toString().split('.');

    var lastThree = string_value[0].substring(string_value[0].length - 3);
    var otherNumbers = string_value[0].substring(0, string_value[0].length - 3);
    var decimalValue = (string_value[1] != undefined) ? Number('0.' + string_value[1]).toFixed(2).replace(/^0+/, '') : '.00';

    if (otherNumbers != '' && otherNumbers != '-')
        lastThree = ',' + lastThree;

    var res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree + decimalValue;
    return res;
};
