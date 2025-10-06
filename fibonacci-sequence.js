// recursive
function fibs(n, arr = [0, 1]) {
  if (n <= arr.length) return arr;
  fibs(n - 1, arr);
  arr.push(arr[arr.length - 2] + arr[arr.length - 1]);
  return arr;
}

// iterative
function fibsRec(n) {
  const arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 2] + arr[i - 1]);
  }
  return arr;
}
