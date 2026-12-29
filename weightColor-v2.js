export function getWeightChangeColor(weightDiff, goal) {
  if (weightDiff === 0) return 'text-gray-400';
  const isWeightLoss = weightDiff < 0;

  if (goal === 'cut') {
    return isWeightLoss ? 'text-green-500' : 'text-red-500';
  }
  if (goal === 'lean_bulk') {
    return isWeightLoss ? 'text-red-500' : 'text-green-500';
  }
  return 'text-gray-400';
}

export function getWeightChangeHexColor(weightDiff, goal) {
  if (weightDiff === 0) return '#9ca3af';
  const isWeightLoss = weightDiff < 0;
  const green = '#22c55e';
  const red = '#ef4444';

  if (goal === 'cut') {
    return isWeightLoss ? green : red;
  }
  if (goal === 'lean_bulk') {
    return isWeightLoss ? red : green;
  }
  return '#9ca3af';
}
