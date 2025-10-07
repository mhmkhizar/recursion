function mergeSort(arr) {
  if (arr.length === 0) return [];
  if (arr.length === 1) return arr;
  let half = Math.floor(arr.length / 2);
  let firstHalf = mergeSort(arr.slice(0, half));
  let secondHalf = mergeSort(arr.slice(half));
  let result = [];
  let i = 0;
  let j = 0;
  while (i < firstHalf.length && j < secondHalf.length)
    if (firstHalf[i] < secondHalf[j]) result.push(firstHalf[i++]);
    else result.push(secondHalf[j++]);
  result.push(...firstHalf.slice(i));
  result.push(...secondHalf.slice(j));
  return result;
}
