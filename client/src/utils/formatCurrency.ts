/**
 * Format a number as currency with RS prefix
 * @param amount - The amount to format
 * @returns Formatted string with RS prefix
 */
const formatCurrency = (amount: number | undefined | null): string => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return 'RS 0';
  }
  return `RS ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export default formatCurrency;

