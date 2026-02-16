function posiciones(arr) {
  let resultado = [];
  arr.forEach((num, index) => {
    if (num % 2 === 0) resultado.push(index);
  });
  return resultado;
}

console.log(posiciones([1, 2, 3, 4, 5, 6]));
console.log(posiciones([]));
