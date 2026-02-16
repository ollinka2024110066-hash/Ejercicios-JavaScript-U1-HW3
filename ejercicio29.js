function numAsteriscos(arr) {
  return arr.filter(e => e === "*").length;
}

console.log(numAsteriscos(['', '*', '', '*']));
console.log(numAsteriscos(['*', '*', '*']));
console.log(numAsteriscos([]));
