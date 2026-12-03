
export function calculatePercentage(value, maxValue) {
  if (maxValue === 0) {
    return 0; 
  }
  
  return (value / maxValue) * 100;
}