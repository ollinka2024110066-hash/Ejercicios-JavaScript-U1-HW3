function max(arr) {
  let mayor = arr[0];
  for (let num of arr) {
    if (num > mayor) mayor = num;
  }
  return mayor;
}

console.log(max([3,9,6]));
console.log(max([67,35,54,26]));
console.log(max([5,9,2,4,5,7]));
