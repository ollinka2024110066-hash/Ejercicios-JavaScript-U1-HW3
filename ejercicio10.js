function numeroDeCaracteres(str, char) {
  let contador = 0;
  for (let letra of str) {
    if (letra === char) contador++;
  }
  return contador;
}

console.log(numeroDeCaracteres("Hola Mundo", "o"));
console.log(numeroDeCaracteres("MMMMM", "m"));
console.log(numeroDeCaracteres("eeee", "e"));
