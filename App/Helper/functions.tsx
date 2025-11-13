// import Clipboard from "@react-native-clipboard/clipboard";
// import Toast from "react-native-toast-message";

// to copy selected item to clipboard
// export const _copyToClipboard = (item: string) => {
//     Toast.show({ type: 'success', text1: "Successfully copied" });
//     Clipboard.setString(item);
// };
export const _maskPhoneNumber = (phoneNumber: string): string => {
  const phoneStr = phoneNumber.toString();
  const maskedNumber = phoneStr.slice(0, 2) + 'xxxxxxx' + phoneStr.slice(-2);
  return maskedNumber;
};

export const _maskEmailAddress = (email: string): string => {
  const atIndex = email.indexOf('@');
  const localPart = email.slice(0, atIndex);
  const domain = email.slice(atIndex);
  const maskedLocalPart = localPart.substring(0, 2) + 'xxxxx';
  return maskedLocalPart + domain;
};

export const _calculateInflation = (
  presentValue: number,
  inflationRate: number,
  years: number,
): string => {
  const futureValue = presentValue * Math.pow(1 + inflationRate / 100, years);
  return futureValue.toFixed();
};

export const _calculateSip = (
  corpus_value: number,
  tenure: number,
  return_rate: number,
): string => {
  const yearly_return_rate = return_rate / 100;
  const monthly_return_rate = yearly_return_rate / 12;
  const number_of_payment = tenure * 12;
  const corpus_amount = corpus_value;
  const monthly_investment_amount =
    corpus_amount /
    (((Math.pow(1 + monthly_return_rate, number_of_payment) - 1) / monthly_return_rate) *
      (1 + monthly_return_rate));
  console.log(
    'monthlyInvestmentAmount ::=>',
    monthly_investment_amount,
    monthly_investment_amount.toFixed(),
  );
  return monthly_investment_amount.toFixed();
};

export const _calculateCompoundInterest = (
  principal_amount: number,
  return_rate: number,
  times_compounded: number,
  tenure: number,
): { totalAmount: string; interestEarned: string } => {
  const interestRate = return_rate / 100;
  const amount =
    principal_amount * Math.pow(1 + interestRate / times_compounded, times_compounded * tenure);
  const compoundInterest = amount - principal_amount;
  return {
    totalAmount: amount.toFixed(2),
    interestEarned: compoundInterest.toFixed(2),
  };
};

export const _handleGoalNavigation = (short_name: string): string | null => {
  switch (short_name) {
    case 'Dream Home':
      return 'house';
    case 'Wedding':
      return 'wedding';
    case 'Retirement':
      return 'retirement';
    case "Child's Future":
      return 'education';
    case 'Dream Car':
      return 'car';
    case 'Custom':
      return 'custom-goal';
    default:
      return null;
  }
};

export const _productNavigation = (name: string): string | null => {
  switch (name) {
    case 'Goals':
      return 'goal';
    case 'Explore Funds':
      return 'fund-list';
    case 'Smart Basket':
      return 'baskets';
    case 'Gold Maxx':
      return 'gold-invest';
    case 'Insta Save':
      return 'insta-save';
    case 'NFO':
      return 'nfo-list';
    case 'Lumpsum':
      return 'lumpsum'; // fixed typo
    case 'SIP':
      return 'sip';
    case 'SWP':
      return 'swp-list';
    case 'STP':
      return 'stp-list';
    case 'Switch':
      return 'switch-list';
    default:
      return null;
  }
};

export const _calculateGoalSip = (
  corpus_value: number,
  tenure: number,
  return_rate: number,
): number | null | string => {
  const yearly_return_rate = return_rate / 100;
  const monthly_return_rate = yearly_return_rate / 12;
  const number_of_payment = tenure * 12;
  const corpus_amount = corpus_value;
  const monthly_investment_amount =
    corpus_amount /
    (((Math.pow(1 + monthly_return_rate, number_of_payment) - 1) / monthly_return_rate) *
      (1 + monthly_return_rate));
  console.log({
    return_rate,
    yearly_return_rate,
    monthly_return_rate,
  });
  return monthly_investment_amount;
};

export const _calculateLumpsumReturn = (
  principal: number,
  tenureYears: number,
  rate: number,
): number | null | string => {
  const monthlyRate = rate / 100 / 1;
  const months = tenureYears * 1;
  const maturityAmount = principal * Math.pow(1 + monthlyRate, months);
  return parseFloat(maturityAmount.toFixed(2));
};

export const _calculateGoalFromSipAndLumpsum = (
  sipAmount: number,
  lumpsumAmount: number,
  tenure: number,
  returnRate: number,
): { goalAmount: number; targetYear: number } => {
  if (!sipAmount && !lumpsumAmount) {
    return { goalAmount: 0, targetYear: new Date().getFullYear() };
  }

  const r = returnRate / 100 / 12;
  const n = tenure * 12;

  const fvSip = sipAmount * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);

  const fvLumpsum = lumpsumAmount * Math.pow(1 + r, n);

  const goalAmount = fvSip + fvLumpsum;
  const targetYear = tenure;

  return {
    goalAmount: parseFloat(goalAmount.toFixed(2)),
    targetYear,
  };
};
