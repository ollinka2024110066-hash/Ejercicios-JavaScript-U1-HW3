function empiezanConA(arr) {
  return arr.filter(p => p.toLowerCase().startsWith("a"));
}

console.log(empiezanConA(["beta", "alfa", "Arbol", "gama"]));
console.log(empiezanConA(["beta", "delta", "gama"]));
console.log(empiezanConA([]));
